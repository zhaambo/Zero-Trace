from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Optional
import random

app = FastAPI(title="Carbon AI Backend", version="1.0.0")

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============================================================================
# Mock Data Generation
# ============================================================================

CARBON_DNA_PROFILES = ["Eco Champion", "Aggressive", "Moderate", "Efficient", "Heavy Emitter"]

def generate_mock_driver_data(driver_id: int):
    """Generate realistic mock data for a driver."""
    random.seed(driver_id)
    
    return {
        "driver_id": driver_id,
        "total_trips": random.randint(50, 500),
        "avg_actual_co2": random.uniform(100, 300),
        "avg_predicted_co2": random.uniform(95, 295),
        "avg_eco_score": random.uniform(60, 95),
        "total_carbon_saved": random.uniform(1000, 10000),
        "carbon_dna_cluster": random.choice(CARBON_DNA_PROFILES)
    }

def generate_mock_trip_data(trip_id: int):
    """Generate realistic mock trip data."""
    random.seed(trip_id)
    
    distance = random.uniform(10, 100)
    duration = random.uniform(15, 120)
    avg_speed = distance / (duration / 60)
    traffic_index = random.uniform(0.3, 0.9)
    
    predicted_co2 = distance * 2.3 * (1 + traffic_index * 0.5)
    actual_co2 = predicted_co2 * random.uniform(0.9, 1.15)
    
    return {
        "trip_id": trip_id,
        "distance_km": round(distance, 2),
        "duration_min": round(duration, 1),
        "avg_speed_kmh": round(avg_speed, 1),
        "traffic_index": round(traffic_index, 2),
        "predicted_co2_g": round(predicted_co2, 1),
        "actual_co2_g": round(actual_co2, 1),
        "eco_score": random.uniform(60, 95),
        "carbon_saved_g": max(0, round(predicted_co2 - actual_co2, 1))
    }

# ============================================================================
# Pydantic Models
# ============================================================================

class PredictionRequest(BaseModel):
    driver_id: int
    distance_km: float
    duration_min: float
    avg_speed_kmh: float
    traffic_index: float

class ExplainabilityRequest(BaseModel):
    driver_id: int
    distance_km: float
    duration_min: float
    avg_speed_kmh: float
    traffic_index: float

class InterventionRequest(BaseModel):
    driver_id: int
    distance_km: float
    avg_speed_kmh: float
    traffic_index: float

class RouteComparisonRequest(BaseModel):
    start_lat: float
    start_lon: float
    end_lat: float
    end_lon: float

# ============================================================================
# API Endpoints
# ============================================================================

@app.get("/")
async def root():
    """Health check endpoint."""
    return {"status": "online", "message": "Carbon AI Backend is running"}

@app.get("/drivers/{driver_id}/summary")
async def get_driver_summary(driver_id: int):
    """Get driver summary statistics."""
    return generate_mock_driver_data(driver_id)

@app.post("/predict")
async def predict_emission(request: PredictionRequest):
    """Predict CO2 emissions for a trip."""
    # Simple prediction formula
    base_emission = request.distance_km * 2.3
    speed_factor = 1 + (abs(request.avg_speed_kmh - 50) / 100)
    traffic_factor = 1 + (request.traffic_index * 0.5)
    
    predicted_co2 = base_emission * speed_factor * traffic_factor
    
    # Determine driver profile
    driver_data = generate_mock_driver_data(request.driver_id)
    driver_profile = driver_data["carbon_dna_cluster"]
    
    # Top contributors
    contributors = [
        {
            "feature": "distance_km",
            "contribution": request.distance_km * 1.5,
            "explanation": f"Distance of {request.distance_km:.1f}km significantly impacts emissions"
        },
        {
            "feature": "traffic_index",
            "contribution": request.traffic_index * 30,
            "explanation": f"Traffic level at {request.traffic_index:.2f} increases idle time and fuel consumption"
        },
        {
            "feature": "avg_speed_kmh",
            "contribution": abs(request.avg_speed_kmh - 50) * 0.8,
            "explanation": f"Speed of {request.avg_speed_kmh:.1f} km/h deviates from optimal 50 km/h"
        }
    ]
    
    # Sort by contribution
    contributors.sort(key=lambda x: abs(x["contribution"]), reverse=True)
    
    # Eco suggestions
    suggestions = []
    if request.avg_speed_kmh > 70:
        suggestions.append("Reduce speed to 60-70 km/h for optimal fuel efficiency")
    if request.traffic_index > 0.7:
        suggestions.append("Consider traveling during off-peak hours to avoid heavy traffic")
    if request.distance_km > 50:
        suggestions.append("Plan route with fewer stops to maintain consistent speed")
    suggestions.append("Use eco-mode if available in your vehicle")
    
    return {
        "predicted_co2_g": round(predicted_co2, 1),
        "driver_profile": driver_profile,
        "top_contributors": contributors[:3],
        "eco_suggestions": suggestions
    }

@app.post("/explain")
async def explain_prediction(request: ExplainabilityRequest):
    """Provide SHAP-based explanation for prediction."""
    base_emission = request.distance_km * 2.3
    speed_factor = 1 + (abs(request.avg_speed_kmh - 50) / 100)
    traffic_factor = 1 + (request.traffic_index * 0.5)
    predicted_co2 = base_emission * speed_factor * traffic_factor
    
    # SHAP values (mock)
    shap_values = {
        "distance_km": request.distance_km * 1.8,
        "duration_min": request.duration_min * 0.5,
        "avg_speed_kmh": (request.avg_speed_kmh - 50) * 0.6,
        "traffic_index": request.traffic_index * 25,
        "base_value": 50
    }
    
    top_features = [
        {
            "feature": "distance_km",
            "shap_value": shap_values["distance_km"],
            "explanation": "Distance is the primary factor in determining emissions"
        },
        {
            "feature": "traffic_index",
            "shap_value": shap_values["traffic_index"],
            "explanation": "Traffic congestion increases idle time and fuel consumption"
        },
        {
            "feature": "avg_speed_kmh",
            "shap_value": shap_values["avg_speed_kmh"],
            "explanation": "Speed deviation from optimal range affects efficiency"
        }
    ]
    
    plain_explanation = (
        f"This trip is predicted to emit {predicted_co2:.1f}g of CO₂. "
        f"The main contributor is the distance of {request.distance_km:.1f}km, which accounts for most of the emissions. "
        f"Traffic conditions (index: {request.traffic_index:.2f}) add additional emissions due to stop-and-go driving. "
        f"Your average speed of {request.avg_speed_kmh:.1f} km/h also impacts fuel efficiency."
    )
    
    return {
        "predicted_co2_g": round(predicted_co2, 1),
        "shap_values": shap_values,
        "top_features": top_features,
        "plain_explanation": plain_explanation
    }

@app.post("/interventions/recommend")
async def recommend_interventions(request: InterventionRequest):
    """Recommend interventions to reduce emissions."""
    recommendations = []
    
    if request.avg_speed_kmh > 80:
        recommendations.append({
            "trigger": "High speed detected (>80 km/h)",
            "action": "Reduce speed to 70-75 km/h",
            "expected_saving_pct": 15.0,
            "estimated_co2_saved_g": request.distance_km * 2.3 * 0.15,
            "explanation": "Driving at moderate speeds significantly improves fuel efficiency and reduces emissions."
        })
    
    if request.traffic_index > 0.7:
        recommendations.append({
            "trigger": "Heavy traffic conditions",
            "action": "Use alternative route or reschedule trip",
            "expected_saving_pct": 20.0,
            "estimated_co2_saved_g": request.distance_km * 2.3 * 0.20,
            "explanation": "Avoiding congested routes reduces idle time and improves overall efficiency."
        })
    
    if request.distance_km > 30:
        recommendations.append({
            "trigger": "Long distance trip",
            "action": "Combine multiple errands in one trip",
            "expected_saving_pct": 10.0,
            "estimated_co2_saved_g": 30 * 2.3 * 0.10,
            "explanation": "Combining trips reduces total distance and cold-start emissions."
        })
    
    # Always add a general eco-driving tip
    recommendations.append({
        "trigger": "General eco-driving opportunity",
        "action": "Maintain steady speed and anticipate stops",
        "expected_saving_pct": 8.0,
        "estimated_co2_saved_g": request.distance_km * 2.3 * 0.08,
        "explanation": "Smooth acceleration and deceleration improve fuel economy."
    })
    
    return {"recommendations": recommendations}

@app.post("/routing/compare")
async def compare_routes(request: RouteComparisonRequest):
    """Compare fastest vs lowest-carbon routes."""
    # Calculate distance (simple Euclidean for demo)
    import math
    distance = math.sqrt(
        (request.end_lat - request.start_lat)**2 + 
        (request.end_lon - request.start_lon)**2
    ) * 111  # Rough km conversion
    
    # Fastest route
    fastest_distance = distance
    fastest_duration = distance / 60 * 60  # Assume 60 km/h
    fastest_co2 = fastest_distance * 2.5
    
    # Lowest carbon route (slightly longer but more efficient)
    lowest_carbon_distance = distance * 1.15
    lowest_carbon_duration = lowest_carbon_distance / 50 * 60  # Slower but efficient
    lowest_carbon_co2 = lowest_carbon_distance * 2.0
    
    # Generate mock path points
    fastest_path = [
        [request.start_lat, request.start_lon],
        [request.start_lat + (request.end_lat - request.start_lat) * 0.5, 
         request.start_lon + (request.end_lon - request.start_lon) * 0.5],
        [request.end_lat, request.end_lon]
    ]
    
    lowest_carbon_path = [
        [request.start_lat, request.start_lon],
        [request.start_lat + (request.end_lat - request.start_lat) * 0.3,
         request.start_lon + (request.end_lon - request.start_lon) * 0.4],
        [request.start_lat + (request.end_lat - request.start_lat) * 0.7,
         request.start_lon + (request.end_lon - request.start_lon) * 0.6],
        [request.end_lat, request.end_lon]
    ]
    
    carbon_reduction_pct = ((fastest_co2 - lowest_carbon_co2) / fastest_co2) * 100
    
    return {
        "fastest_route": {
            "path": fastest_path,
            "distance_km": round(fastest_distance, 2),
            "duration_min": round(fastest_duration, 1),
            "co2_g": round(fastest_co2, 1),
            "route_type": "fastest"
        },
        "lowest_carbon_route": {
            "path": lowest_carbon_path,
            "distance_km": round(lowest_carbon_distance, 2),
            "duration_min": round(lowest_carbon_duration, 1),
            "co2_g": round(lowest_carbon_co2, 1),
            "route_type": "lowest_carbon"
        },
        "carbon_reduction_pct": round(carbon_reduction_pct, 1),
        "explanation": f"The eco-route saves {carbon_reduction_pct:.1f}% CO₂ by avoiding high-traffic areas, though it takes {lowest_carbon_duration - fastest_duration:.1f} minutes longer."
    }

@app.get("/trips/{trip_id}/compare")
async def get_trip_comparison(trip_id: int):
    """Compare predicted vs actual emissions for a trip."""
    trip_data = generate_mock_trip_data(trip_id)
    
    return {
        "trip_id": trip_id,
        "predicted_co2_g": trip_data["predicted_co2_g"],
        "actual_co2_g": trip_data["actual_co2_g"],
        "error_delta_g": round(trip_data["actual_co2_g"] - trip_data["predicted_co2_g"], 1),
        "eco_score": round(trip_data["eco_score"], 1),
        "carbon_saved_g": trip_data["carbon_saved_g"],
        "trip_inputs": {
            "distance_km": trip_data["distance_km"],
            "duration_min": trip_data["duration_min"],
            "avg_speed_kmh": trip_data["avg_speed_kmh"],
            "traffic_index": trip_data["traffic_index"]
        }
    }

@app.get("/heatmap")
async def get_heatmap(metric: str = "co2", time_slot: Optional[str] = None):
    """Get city emission heatmap data."""
    # Generate grid data for a city (mock)
    heatmap_data = []
    
    for lat in range(37, 39):  # San Francisco area
        for lon in range(-123, -121):
            for offset_lat in [0, 0.1, 0.2]:
                for offset_lon in [0, 0.1, 0.2]:
                    grid_lat = lat + offset_lat
                    grid_lon = lon + offset_lon
                    
                    # Random but consistent values based on location
                    random.seed(int((grid_lat + grid_lon) * 1000))
                    
                    heatmap_data.append({
                        "grid_lat": round(grid_lat, 2),
                        "grid_lon": round(grid_lon, 2),
                        "avg_co2": round(random.uniform(80, 200), 1),
                        "avg_aqi": round(random.uniform(30, 150), 0),
                        "avg_eco_score": round(random.uniform(60, 90), 1),
                        "time_slot": time_slot or "morning",
                        "trip_count": random.randint(10, 100)
                    })
    
    return {
        "data": heatmap_data[:50],  # Limit to 50 for performance
        "metric": metric,
        "time_slot": time_slot
    }

@app.get("/ev/charge-recommendation")
async def get_ev_charge_recommendation(latitude: float, longitude: float):
    """Get EV charging time recommendation."""
    # Mock recommendation based on location
    random.seed(int((latitude + longitude) * 100))
    
    time_slots = [
        "2:00 AM - 6:00 AM",
        "10:00 PM - 2:00 AM",
        "12:00 PM - 3:00 PM",
        "6:00 AM - 9:00 AM"
    ]
    
    best_slot = random.choice(time_slots)
    grid_co2 = random.uniform(200, 600)
    renewable_pct = random.uniform(20, 80)
    
    return {
        "best_time_slot": best_slot,
        "grid_co2_intensity": round(grid_co2, 2),
        "renewable_pct": round(renewable_pct, 1),
        "reason": f"Grid has {renewable_pct:.1f}% renewable energy during {best_slot}, with lowest CO₂ intensity of {grid_co2:.1f}g/kWh"
    }

@app.get("/leaderboard")
async def get_leaderboard(sort_by: str = "eco_score"):
    """Get driver leaderboard."""
    # Generate leaderboard for multiple drivers
    drivers = []
    
    for driver_id in range(1, 21):  # 20 drivers
        driver_data = generate_mock_driver_data(driver_id)
        drivers.append({
            "driver_id": driver_id,
            "eco_score": round(driver_data["avg_eco_score"], 1),
            "carbon_saved_g": round(driver_data["total_carbon_saved"], 0),
            "avg_co2_g": round(driver_data["avg_actual_co2"], 1),
            "total_trips": driver_data["total_trips"],
            "carbon_dna_cluster": driver_data["carbon_dna_cluster"],
            "rank": 0  # Will be assigned after sorting
        })
    
    # Sort based on criteria
    if sort_by == "eco_score":
        drivers.sort(key=lambda x: x["eco_score"], reverse=True)
    elif sort_by == "carbon_saved":
        drivers.sort(key=lambda x: x["carbon_saved_g"], reverse=True)
    elif sort_by == "low_emission":
        drivers.sort(key=lambda x: x["avg_co2_g"])
    
    # Assign ranks
    for idx, driver in enumerate(drivers):
        driver["rank"] = idx + 1
    
    return {
        "leaderboard": drivers,
        "sort_by": sort_by
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
