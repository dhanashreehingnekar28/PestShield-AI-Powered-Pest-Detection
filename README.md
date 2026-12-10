# PestShield – AI-Powered Pest Detection and Monitoring

PestShield is a precision agriculture platform designed to help farmers monitor pest activity, manage crop health, track farm activities, and identify potential pest outbreak risks.

The platform combines an interactive React frontend, a Node.js and Express backend with MongoDB, and an optional Python-based AI image classification service to support smarter agricultural monitoring and decision-making.

## Features

- **User Authentication:** Separate farmer and administrator accounts with role-based access control.
- **Farm Management:** Create and manage farms and maintain crop-related information.
- **Crop Lifecycle Guidance:** Access crop lifecycle information and agricultural recommendations.
- **Pest Reporting:** Submit pest and disease reports with photographs and track report status.
- **AI-Powered Pest Detection:** Optional image classification service for AI-assisted pest identification.
- **Admin Dashboard:** Review pest reports, manage users, and maintain the pest information library.
- **Outbreak Monitoring:** Monitor pest outbreak alerts and location-based risk information.
- **Interactive Maps:** Visualize farm locations, pest reports, and outbreak zones.
- **Weather Information:** Access weather-related context for agricultural monitoring.
- **Field Activity Planning:** Organize and manage farming activities.
- **Responsive Interface:** User-friendly, English-language interface for different screen sizes.

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React 18, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| AI Service | Python, FastAPI, PyTorch |
| API Communication | Axios, REST APIs |
| Maps and Location | Map-based visualization and geolocation |
| Authentication | JWT-based authentication |
| Deployment | Vercel, Render |

## Project Structure

```text
PestShield-AI-Powered-Pest-Detection/
│
├── ai-service/                 # Python AI image classification service
│   ├── models/                 # Trained models and class labels
│   ├── app.py                  # FastAPI application
│   ├── models.py               # Model-related functionality
│   ├── class_names.py          # Class label definitions
│   ├── requirements.txt        # Python dependencies
│   └── README.md               # AI service documentation
│
├── client/                     # React frontend application
│   ├── public/                 # Static assets
│   ├── src/
│   │   ├── api/                 # API communication
│   │   ├── components/          # Reusable UI components
│   │   ├── context/             # Authentication context
│   │   ├── data/                # Application data
│   │   ├── pages/               # Application pages
│   │   ├── styles/              # Shared styles
│   │   ├── App.jsx              # Main application component
│   │   └── main.jsx             # Application entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/                     # Node.js and Express backend
│   ├── config/                  # Database and application configuration
│   ├── controllers/             # Request controllers
│   ├── data/                    # Pest and crop information
│   ├── middleware/              # Authentication and validation
│   ├── models/                  # MongoDB models
│   ├── routes/                  # API routes
│   ├── scripts/                 # Database and admin scripts
│   ├── services/                # Application services
│   ├── utils/                   # Helper functions
│   ├── validators/              # Request validation
│   ├── package.json
│   └── package-lock.json
│
├── allDistricts.csv              # District reference data
├── render.yaml                  # Render deployment configuration
├── .gitignore                   # Git ignored files
└── README.md                    # Project documentation
```

## Requirements

Before running the project, make sure you have installed:

- [Node.js](https://nodejs.org/) and npm.
- [MongoDB](https://www.mongodb.com/) database.
- [Python 3.10+](https://www.python.org/) and pip (required only for the AI service).
- Trained AI model files (required only for AI-powered predictions).

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/dhanashreehingnekar28/PestShield-AI-Powered-Pest-Detection.git

cd PestShield-AI-Powered-Pest-Detection
```

### 2. Configure the Backend

Navigate to the server directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create the environment configuration file:

```powershell
Copy-Item .env.example .env.demo
```

Configure the following environment variables in `server/.env.demo`:

```env
PESTSHIELD_MODE=demo
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_private_jwt_secret
CLIENT_URL=http://localhost:5173

ADMIN_NAME=Administrator
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_admin_password

AI_SERVICE_URL=http://localhost:8000
```

**Important:** Use a MongoDB database named `pestshield_demo` when running in demo mode. The server validates the database name before connecting.

Start the backend:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

API health check:

```text
http://localhost:5000/api/health
```

### 3. Configure the Frontend

Open a second terminal and navigate to the client directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Create the environment file:

```powershell
Copy-Item .env.example .env
```

Configure `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

### 4. Configure the Optional AI Service

The AI service provides image-based pest classification. It is optional and can be run separately from the main application.

Open a third terminal:

```bash
cd ai-service
```

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate the environment on Windows:

```powershell
venv\Scripts\Activate.ps1
```

Install Python dependencies:

```bash
pip install -r requirements.txt
```

Place the trained model files and `class_names.json` inside:

```text
ai-service/models/
```

The service currently expects these model filenames:

- `groundnut_mobilenet_v2.pt`
- `potato_mobilenet_v2.pt`
- `chilli_mobilenet_v2.pt`

Start the AI service:

```bash
python -m uvicorn app:app --reload --port 8000
```

The AI service runs at:

```text
http://localhost:8000
```

Available endpoints:

- `GET /health` – Check AI service availability.
- `POST /predict` – Perform image classification.

The frontend communicates with the Node.js backend, which forwards prediction requests to the Python AI service.

For additional model setup and troubleshooting, refer to [AI Service Documentation](ai-service/README.md).

## Application Modules

| Module | Description |
|---|---|
| Landing Page | Introduces PestShield and its functionality. |
| Authentication | Handles farmer registration and login. |
| Farmer Dashboard | Provides an overview of farming activities and pest information. |
| Farm Management | Allows farmers to create and manage farm details. |
| Crop Lifecycle | Displays crop growth stages and related guidance. |
| Pest Reporting | Allows farmers to report pests and upload images. |
| My Reports | Displays submitted reports and their statuses. |
| AI Pest Detection | Provides AI-assisted image classification. |
| Outbreak Monitoring | Displays pest alerts and outbreak information. |
| Interactive Map | Visualizes geographical pest activity. |
| Field Activities | Helps organize agricultural activities. |
| Admin Dashboard | Provides administrative monitoring and management. |
| User Management | Allows administrators to manage user accounts. |
| Pest Management | Allows administrators to maintain pest information. |

## Main Application Routes

| Route | Access | Purpose |
|---|---|---|
| `/` | Public | Landing page |
| `/login` | Public | User login |
| `/register` | Public | Farmer registration |
| `/dashboard` | Farmer / Admin | Role-based dashboard |
| `/create-farm` | Farmer | Create a farm |
| `/crop-lifecycle/:crop` | Authenticated | Crop lifecycle information |
| `/report-pest` | Farmer | Submit pest reports |
| `/my-reports` | Farmer | View submitted reports |
| `/activities` | Farmer | Manage field activities |
| `/map` | Authenticated | View outbreak maps |
| `/admin` | Admin | Manage pest reports |
| `/admin/users` | Admin | Manage users |
| `/admin/pests` | Admin | Manage pest information |

## API Overview

The backend provides REST APIs organized into the following route groups:

| API Route | Functionality |
|---|---|
| `/api/auth` | Authentication and user accounts |
| `/api/farms` | Farm management |
| `/api/pests` | Pest information |
| `/api/pest-reports` | Pest reporting |
| `/api/pest-detection` | AI-assisted pest detection |
| `/api/alerts` | Outbreak alerts |
| `/api/admin/users` | User administration |
| `/api/map` | Map and geographical information |
| `/api/activities` | Field activity management |
| `/api/dashboard` | Dashboard information |
| `/api/weather` | Weather information |
| `/api/health` | Backend health check |

Authentication is handled using JWT bearer tokens. The frontend attaches the stored authentication token to authorized API requests.

## Database and Admin Setup

PestShield uses MongoDB for storing application data.

The backend supports two operating modes:

| Mode | Database |
|---|---|
| Demo | `pestshield_demo` |
| Real | `pestshield_real` |

The selected mode is controlled through `PESTSHIELD_MODE`.

The backend loads the corresponding environment file:

- Demo mode: `server/.env.demo`
- Real mode: `server/.env.real`

If `PESTSHIELD_MODE` is not specified, the application defaults to demo mode.

The initial administrator account is created automatically using the configured `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` values when an administrator does not already exist.

To populate demo database seed data:

```bash
cd server
npm run seed
```

**Note:** The seed command is restricted to the demo database and will not populate the real database.

## Build for Production

To create a production build of the frontend:

```bash
cd client
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

The backend and frontend can be deployed separately using their respective hosting configurations.

The root `render.yaml` file provides Render deployment configuration.

## Security and Configuration Notes

- Never commit `.env` files, database connection strings, JWT secrets, or administrator passwords.
- Keep environment-specific configuration files private.
- Use strong and unique JWT secrets.
- Configure `CLIENT_URL` with the correct frontend origin.
- Use separate MongoDB databases and credentials for demo and real environments.
- Use persistent storage for uploaded images in production.
- Keep trained AI model files available when enabling image predictions.
- The main application can operate without the optional AI service.

## Troubleshooting

| Issue | Suggested Solution |
|---|---|
| MongoDB connection error | Verify the MongoDB connection string and database name. |
| Database mode mismatch | Check `PESTSHIELD_MODE` and the selected database. |
| Missing JWT secret | Configure `JWT_SECRET` in the selected backend environment file. |
| CORS error | Verify that `CLIENT_URL` matches the frontend origin. |
| Frontend cannot connect to backend | Check that the backend is running and `VITE_API_URL` is correct. |
| AI prediction unavailable | Verify that FastAPI is running and `AI_SERVICE_URL` is configured. |
| Model loading error | Check that the trained model files and `class_names.json` are present. |
| Image upload failure | Verify that the backend can write to its upload storage location. |

## Future Scope

PestShield can be further enhanced through:

- Improved AI-based pest and disease recognition.
- Expanded crop-specific recommendations.
- More advanced outbreak prediction and monitoring.
- Enhanced geographical visualization.
- Additional agricultural data integrations.

## Project Repository

**GitHub:** [PestShield – AI-Powered Pest Detection](https://github.com/dhanashreehingnekar28/PestShield-AI-Powered-Pest-Detection)

---

*PestShield – Supporting smarter farming through AI-powered pest detection, monitoring, and precision agriculture.*
