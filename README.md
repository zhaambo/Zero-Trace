# Zero Trace - Carbon AI Platform

AI-driven carbon emission intelligence platform for fleet operators, city planners, and sustainability teams.

## 🌱 Overview

Zero Trace is a comprehensive platform that combines AI-powered prediction, real-time analysis, and actionable insights to help reduce carbon emissions in transportation.

### Key Features

- 🔮 **Carbon Prediction**: Predict vehicle CO₂ emissions before trips
- 🧬 **Driver Profiling**: Analyze driver behavior (Carbon DNA)
- 💡 **Smart Interventions**: Get personalized eco-driving recommendations
- 🗺️ **Green Routing**: Compare fastest vs lowest-carbon routes
- 📊 **City Heatmaps**: Visualize emission density across city grids
- ⚡ **EV Optimization**: Find optimal charging times
- 🏆 **Gamification**: Driver leaderboards and rankings
- 🧠 **AI Explainability**: SHAP-based explanations for predictions

## 🚀 Quick Start

### Prerequisites

- **Node.js**: v20.9.0+ (recommended) or v18.19.1+
- **Python**: v3.8+
- **npm**: v9+

### Installation

```bash
# Clone the repository
git clone https://github.com/zhaambo/Zero-Trace.git
cd Zero-Trace

# Install frontend dependencies
cd carbon-ai-frontend
npm install

# Install backend dependencies
cd ../backend
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### Running the Application

**Terminal 1 - Backend:**
```bash
cd backend
source venv/bin/activate  # On Windows: venv\Scripts\activate
python main.py
```
Backend runs at: `http://localhost:8000`

**Terminal 2 - Frontend:**
```bash
cd carbon-ai-frontend
npm run dev
```
Frontend runs at: `http://localhost:3000`

## 📁 Project Structure

```
Zero-Trace/
├── carbon-ai-frontend/     # Next.js 14 frontend
│   ├── src/
│   │   ├── app/           # Next.js pages (App Router)
│   │   ├── components/    # Reusable UI components
│   │   ├── lib/           # API client & utilities
│   │   ├── types/         # TypeScript definitions
│   │   └── styles/        # Global styles & themes
│   └── package.json
│
└── backend/               # FastAPI backend
    ├── main.py           # API endpoints & logic
    ├── requirements.txt  # Python dependencies
    └── README.md
```

## 🎯 Features

### 1. Dashboard
Executive overview with metrics, trends, and leaderboards

### 2. Carbon Prediction
Input trip parameters and get CO₂ predictions with eco-driving suggestions

### 3. AI Explainability
SHAP-based analysis showing exactly what factors influence predictions

### 4. Interventions
Personalized recommendations to reduce emissions

### 5. Trip Analysis
Compare predicted vs actual emissions for completed trips

### 6. Green Routing
Visual comparison of fastest vs eco-friendly routes

### 7. City Heatmap
Interactive visualization of emission density across city grids

### 8. EV Charging
Optimal charging time recommendations based on grid CO₂ intensity

### 9. Leaderboard
Gamified driver rankings with eco scores and badges

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Charts**: Recharts
- **Maps**: Leaflet & react-leaflet
- **HTTP**: Axios
- **Styling**: CSS Modules
- **Icons**: Lucide React

### Backend
- **Framework**: FastAPI
- **Language**: Python 3.8+
- **CORS**: Enabled for localhost:3000
- **Data**: Mock data with realistic formulas

## 🌐 API Documentation

Once the backend is running, visit:
- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

### Key Endpoints

- `GET /drivers/{driver_id}/summary` - Driver statistics
- `POST /predict` - Predict CO₂ emissions
- `POST /explain` - Get SHAP explanations
- `POST /interventions/recommend` - Get eco recommendations
- `POST /routing/compare` - Compare routes
- `GET /trips/{trip_id}/compare` - Trip analysis
- `GET /heatmap` - City emission data
- `GET /ev/charge-recommendation` - EV charging optimization
- `GET /leaderboard` - Driver rankings

## 🎨 Design Philosophy

- **Modern & Professional**: Sustainability-themed with gradients and smooth animations
- **Hackathon-Ready**: Clear UI that judges can understand in 30 seconds
- **Production-Grade**: Type-safe, error handling, responsive design
- **User-Friendly**: No technical jargon, driver-friendly language

## 🧪 Demo Mode

The app includes demo controls for easy testing:
- **Role Selector**: Switch between Fleet Manager/Driver/City Planner views
- **Driver/Trip ID**: Quick switching between different data sets
- **Sample Values**: One-click form filling for testing
- **Backend Status**: Real-time connection indicator

## 📝 License

MIT

## 👥 Contributors

Built for sustainability and powered by AI.

---

**Demo ready in < 30 seconds** 🚀🌱
