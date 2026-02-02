// TypeScript interfaces matching backend API contracts

// Driver Summary
export interface DriverSummary {
    driver_id: number;
    total_trips: number;
    avg_actual_co2: number;
    avg_predicted_co2: number;
    avg_eco_score: number;
    total_carbon_saved: number;
    carbon_dna_cluster: string;
}

// Trip Data
export interface TripData {
    trip_id: number;
    driver_id: number;
    distance_km: number;
    duration_min: number;
    avg_speed_kmh: number;
    traffic_index: number;
    actual_co2_g: number;
    predicted_co2_g: number;
    eco_score: number;
    carbon_saved_g: number;
}

// Prediction Request & Response
export interface PredictionRequest {
    driver_id: number;
    distance_km: number;
    duration_min: number;
    avg_speed_kmh: number;
    traffic_index: number;
}

export interface PredictionResponse {
    predicted_co2_g: number;
    driver_profile: string;
    top_contributors: Array<{
        feature: string;
        contribution: number;
        explanation: string;
    }>;
    eco_suggestions: string[];
}

// Explainability
export interface ExplainabilityRequest {
    driver_id: number;
    distance_km: number;
    duration_min: number;
    avg_speed_kmh: number;
    traffic_index: number;
}

export interface ExplainabilityResponse {
    predicted_co2_g: number;
    shap_values: {
        [feature: string]: number;
    };
    top_features: Array<{
        feature: string;
        shap_value: number;
        explanation: string;
    }>;
    plain_explanation: string;
}

// Interventions
export interface InterventionRequest {
    driver_id: number;
    distance_km: number;
    avg_speed_kmh: number;
    traffic_index: number;
}

export interface InterventionRecommendation {
    trigger: string;
    action: string;
    expected_saving_pct: number;
    estimated_co2_saved_g: number;
    explanation: string;
}

export interface InterventionResponse {
    recommendations: InterventionRecommendation[];
}

// Routing
export interface RouteComparisonRequest {
    start_lat: number;
    start_lon: number;
    end_lat: number;
    end_lon: number;
}

export interface Route {
    path: Array<[number, number]>; // [lat, lon] pairs
    distance_km: number;
    duration_min: number;
    co2_g: number;
    route_type: 'fastest' | 'lowest_carbon';
}

export interface RouteComparisonResponse {
    fastest_route: Route;
    lowest_carbon_route: Route;
    carbon_reduction_pct: number;
    explanation: string;
}

// Trip Comparison
export interface TripComparisonResponse {
    trip_id: number;
    predicted_co2_g: number;
    actual_co2_g: number;
    error_delta_g: number;
    eco_score: number;
    carbon_saved_g: number;
    trip_inputs: {
        distance_km: number;
        duration_min: number;
        avg_speed_kmh: number;
        traffic_index: number;
    };
}

// Heatmap
export interface HeatmapDataPoint {
    grid_lat: number;
    grid_lon: number;
    avg_co2: number;
    avg_aqi: number;
    avg_eco_score: number;
    time_slot: string;
    trip_count: number;
}

export interface HeatmapResponse {
    data: HeatmapDataPoint[];
    metric: 'co2' | 'aqi' | 'eco_score';
    time_slot?: string;
}

// EV Charging
export interface EVChargeRequest {
    latitude: number;
    longitude: number;
}

export interface EVChargeResponse {
    best_time_slot: string;
    grid_co2_intensity: number;
    renewable_pct: number;
    reason: string;
}

// Leaderboard
export interface LeaderboardEntry {
    driver_id: number;
    eco_score: number;
    carbon_saved_g: number;
    avg_co2_g: number;
    total_trips: number;
    carbon_dna_cluster: string;
    rank: number;
}

export interface LeaderboardResponse {
    leaderboard: LeaderboardEntry[];
    sort_by: 'eco_score' | 'carbon_saved' | 'low_emission';
}

// Backend Status
export interface BackendStatus {
    status: 'online' | 'offline';
    latency_ms?: number;
}
