
const express = require('express');
const router = express.Router();

const Farm = require('../models/Farm');
const { protect, authorize } = require('../middleware/auth');
const { asyncHandler } = require('../middleware/errorHandler');

const weatherCache = new Map();
const WEATHER_CACHE_TTL_MS = 10 * 60 * 1000;

async function fetchWttrFallback(latitude, longitude) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(
      `https://wttr.in/${encodeURIComponent(latitude)},${encodeURIComponent(longitude)}?format=j1`,
      { signal: controller.signal, headers: { 'User-Agent': 'PestShield/1.0' } }
    );
    if (!res.ok) return null;
    const json = await res.json();
    const cond = json?.current_condition?.[0];
    if (!cond) return null;
    return {
      weather: {
        temperature: Number(cond.temp_C),
        humidity: Number(cond.humidity),
        precipitation: Number(cond.precipMM),
        windSpeed: Number(cond.windspeedKmph),
        weatherCode: Number(cond.weatherCode),
        observedAt: cond.localObsDateTime || new Date().toISOString(),
        timezone: 'auto',
        units: {
          temperature_2m: '°C',
          relative_humidity_2m: '%',
          precipitation: 'mm',
          wind_speed_10m: 'km/h'
        }
      },
      provider: 'wttr.in'
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

// GET /api/weather/farm/:farmId
// Admin can view any farm; farmers can view only their own farms.
router.get(
  '/farm/:farmId',
  protect,
  asyncHandler(async (req, res) => {
    const { farmId } = req.params;

    if (!/^[a-fA-F0-9]{24}$/.test(farmId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid farm ID'
      });
    }

    const farm = await Farm.findById(farmId)
      .select('farmer farmName cropType location')
      .lean();

    if (!farm) {
      return res.status(404).json({
        success: false,
        message: 'Farm not found'
      });
    }

    const isOwner =
      String(farm.farmer) === String(req.user._id);

    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this farm'
      });
    }

    const latitude = farm.location?.latitude;
    const longitude = farm.location?.longitude;

    if (
      typeof latitude !== 'number' ||
      typeof longitude !== 'number' ||
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude) ||
      latitude < -90 ||
      latitude > 90 ||
      longitude < -180 ||
      longitude > 180
    ) {
      return res.status(400).json({
        success: false,
        message: 'Farm has invalid coordinates'
      });
    }

    const params = new URLSearchParams({
      latitude: String(latitude),
      longitude: String(longitude),
      current: [
        'temperature_2m',
        'relative_humidity_2m',
        'precipitation',
        'wind_speed_10m',
        'weather_code'
      ].join(','),
      timezone: 'auto'
    });

    const cacheKey = `${Number(latitude).toFixed(2)},${Number(longitude).toFixed(2)}`;
    const cached = weatherCache.get(cacheKey);
    if (cached && Date.now() - cached.ts < WEATHER_CACHE_TTL_MS) {
      return res.json({
        success: true,
        data: {
          ...cached.data,
          farmId: String(farm._id),
          farmName: farm.farmName,
          cropType: farm.cropType
        }
      });
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    let weatherResult = null;
    try {
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?${params}`,
        { signal: controller.signal }
      );
      if (response.ok) {
        const weatherData = await response.json();
        const current = weatherData.current;
        if (current) {
          weatherResult = {
            weather: {
              temperature: current.temperature_2m,
              humidity: current.relative_humidity_2m,
              precipitation: current.precipitation,
              windSpeed: current.wind_speed_10m,
              weatherCode: current.weather_code,
              observedAt: current.time,
              timezone: weatherData.timezone,
              units: weatherData.current_units
            },
            provider: 'Open-Meteo'
          };
        }
      }
    } catch {
      // Fall through to fallback provider
    } finally {
      clearTimeout(timeout);
    }

    if (!weatherResult) {
      weatherResult = await fetchWttrFallback(latitude, longitude);
    }

    if (!weatherResult) {
      return res.status(502).json({
        success: false,
        message: 'Weather service is temporarily unavailable'
      });
    }

    const payload = {
      farmId: String(farm._id),
      farmName: farm.farmName,
      cropType: farm.cropType,
      locationSource: farm.location.source || 'Unknown',
      coordinates: {
        latitude,
        longitude
      },
      weather: weatherResult.weather,
      provider: weatherResult.provider
    };
    weatherCache.set(cacheKey, { ts: Date.now(), data: payload });

    return res.json({
      success: true,
      data: payload
    });
  })
);

module.exports = router;
