import axios, { AxiosInstance, AxiosError } from 'axios';
import type {
    DriverSummary,
    PredictionRequest,
    PredictionResponse,
    ExplainabilityRequest,
    ExplainabilityResponse,
    InterventionRequest,
    InterventionResponse,
    RouteComparisonRequest,
    RouteComparisonResponse,
    TripComparisonResponse,
    HeatmapResponse,
    EVChargeRequest,
    EVChargeResponse,
    LeaderboardResponse,
    BackendStatus,
} from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

class APIClient {
    private client: AxiosInstance;

    constructor() {
        this.client = axios.create({
            baseURL: API_BASE_URL,
            timeout: 10000,
            headers: {
                'Content-Type': 'application/json',
            },
        });

        // Response interceptor for error handling
        this.client.interceptors.response.use(
            (response) => response,
            (error: AxiosError) => {
                console.error('API Error:', error.message);
                return Promise.reject(error);
            }
        );
    }

    // Health check
    async checkStatus(): Promise<BackendStatus> {
        try {
            const start = Date.now();
            await this.client.get('/');
            const latency = Date.now() - start;
            return { status: 'online', latency_ms: latency };
        } catch (error) {
            return { status: 'offline' };
        }
    }

    // Driver Summary
    async getDriverSummary(driverId: number): Promise<DriverSummary> {
        const response = await this.client.get(`/drivers/${driverId}/summary`);
        return response.data;
    }

    // Prediction
    async predictEmission(request: PredictionRequest): Promise<PredictionResponse> {
        const response = await this.client.post('/predict', request);
        return response.data;
    }

    // Explainability
    async explainPrediction(request: ExplainabilityRequest): Promise<ExplainabilityResponse> {
        const response = await this.client.post('/explain', request);
        return response.data;
    }

    // Interventions
    async getInterventions(request: InterventionRequest): Promise<InterventionResponse> {
        const response = await this.client.post('/interventions/recommend', request);
        return response.data;
    }

    // Route Comparison
    async compareRoutes(request: RouteComparisonRequest): Promise<RouteComparisonResponse> {
        const response = await this.client.post('/routing/compare', request);
        return response.data;
    }

    // Trip Analysis
    async getTripComparison(tripId: number): Promise<TripComparisonResponse> {
        const response = await this.client.get(`/trips/${tripId}/compare`);
        return response.data;
    }

    // Heatmap
    async getHeatmap(metric?: string, timeSlot?: string): Promise<HeatmapResponse> {
        const params: any = {};
        if (metric) params.metric = metric;
        if (timeSlot) params.time_slot = timeSlot;

        const response = await this.client.get('/heatmap', { params });
        return response.data;
    }

    // EV Charging
    async getEVChargeRecommendation(request: EVChargeRequest): Promise<EVChargeResponse> {
        const response = await this.client.get('/ev/charge-recommendation', {
            params: {
                latitude: request.latitude,
                longitude: request.longitude,
            },
        });
        return response.data;
    }

    // Leaderboard
    async getLeaderboard(sortBy?: string): Promise<LeaderboardResponse> {
        const params: any = {};
        if (sortBy) params.sort_by = sortBy;

        const response = await this.client.get('/leaderboard', { params });
        return response.data;
    }
}

export const apiClient = new APIClient();
export default apiClient;
