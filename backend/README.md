# Carbon AI Backend

FastAPI backend for the Carbon AI emission intelligence platform.

## Quick Start

```bash
cd backend
pip install -r requirements.txt
python main.py
```

The backend will run at `http://localhost:8000`

## API Documentation

Once running, visit:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Endpoints

### Driver Summary
- `GET /drivers/{driver_id}/summary` - Get driver statistics

### Prediction & Analysis
- `POST /predict` - Predict CO₂ emissions
- `POST /explain` - Get SHAP-based explanations
- `POST /interventions/recommend` - Get eco-driving recommendations

### Routing
- `POST /routing/compare` - Compare fastest vs eco-friendly routes

### Trip Analysis
- `GET /trips/{trip_id}/compare` - Compare predicted vs actual emissions

### City Intelligence
- `GET /heatmap` - Get city emission heatmap data
- `GET /ev/charge-recommendation` - Get optimal EV charging time

### Leaderboard
- `GET /leaderboard` - Get driver rankings

## Mock Data

The backend uses deterministic mock data generation based on IDs:
- Driver IDs: 1-20 (consistent data per driver)
- Trip IDs: Any positive integer
- All data is generated with realistic formulas

## CORS

CORS is enabled for `http://localhost:3000` to allow frontend integration.
