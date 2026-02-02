# Carbon AI Frontend

Production-grade frontend for AI-driven carbon emission intelligence platform.

## Overview

Carbon AI is an AI-powered platform that helps fleet operators, city planners, and sustainability teams:
- 🔮 Predict vehicle CO₂ emissions before trips
- 🧬 Analyze driver behavior (Carbon DNA)
- 💡 Recommend greener driving interventions
- 🗺️ Compare fastest vs lowest-carbon routes
- 📊 Visualize city-level emission heatmaps
- ⚡ Suggest optimal EV charging times
- 🧠 Explain AI predictions using SHAP

## Tech Stack

- **Framework**: Next.js 14 (App Router) with TypeScript
- **Charts**: Recharts for production-ready visualizations
- **Maps**: Leaflet with react-leaflet
- **HTTP Client**: Axios with type-safe API wrappers
- **Styling**: CSS Modules with sustainability-themed design system
- **State Management**: React Context for demo controls

## Prerequisites

- **Node.js**: v20.9.0 or higher recommended (v18.19.1+ will work with warnings)
- **Backend API**: FastAPI server running at `http://localhost:8000`

## Installation

```bash
# Navigate to project directory
cd carbon-ai-frontend

# Install dependencies
npm install
```

## Running the Application

### Development Mode

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```
carbon-ai-frontend/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── dashboard/          # Executive overview
│   │   ├── predict/            # Carbon prediction
│   │   ├── explain/            # AI explainability (SHAP)
│   │   ├── interventions/      # Actionable recommendations
│   │   ├── routing/            # Green routing comparison
│   │   ├── trips/              # Trip analysis
│   │   ├── heatmap/            # City emission heatmap
│   │   ├── ev-charging/        # EV charging optimization
│   │   └── leaderboard/        # Driver rankings
│   ├── components/             # Reusable UI components
│   │   ├── Card.tsx
│   │   ├── DemoContext.tsx
│   │   ├── DemoControls.tsx
│   │   ├── EmptyState.tsx
│   │   ├── ErrorState.tsx
│   │   ├── LoadingSpinner.tsx
│   │   └── Sidebar.tsx
│   ├── lib/                    # Utilities and API client
│   │   └── api-client.ts
│   ├── types/                  # TypeScript type definitions
│   │   └── index.ts
│   └── styles/                 # Global styles and theme
│       ├── theme.css
│       └── globals.css
├── public/                     # Static assets
└── package.json
```

## Features

### 1️⃣ Dashboard
- Driver summary metrics (total trips, avg CO₂, eco score)
- Carbon savings trend visualization
- Top drivers leaderboard
- City emission snapshot

### 2️⃣ Carbon Prediction
- Input trip parameters (distance, duration, speed, traffic)
- Predict CO₂ emissions
- View driver Carbon DNA profile
- See top contributing factors
- Get eco-driving suggestions

### 3️⃣ AI Explainability
- SHAP feature contribution analysis
- Waterfall chart visualization
- Top 3 influencing factors
- Plain-English explanations

### 4️⃣ Interventions
- Personalized driving recommendations
- Trigger conditions and actions
- Expected carbon savings
- Driver-friendly language

### 5️⃣ Green Routing
- Compare fastest vs lowest-carbon routes
- Visual route overlay (map integration ready)
- Carbon reduction percentage
- Trade-off explanations

### 6️⃣ Trip Analysis
- Predicted vs actual CO₂ comparison
- Error delta visualization
- Eco score and carbon saved metrics
- Trip parameter breakdown

### 7️⃣ City Heatmap
- Emission density by city grid
- Multiple metrics (CO₂, AQI, eco score)
- Time slot filtering
- Interactive visualization (map integration ready)

### 8️⃣ EV Charging
- Best charging time recommendations
- Grid CO₂ intensity analysis
- Renewable energy percentage
- Location-based optimization

### 9️⃣ Leaderboard
- Driver rankings and gamification
- Sort by eco score / carbon saved / emissions
- Driver profile badges
- Performance metrics

## Demo Controls

The sidebar includes demo controls for hackathon presentations:
- **Role Selector**: Fleet Manager / Driver / City Planner
- **Driver ID**: Numeric driver identifier
- **Trip ID**: Trip selector for analysis
- **Backend Status**: Real-time connection indicator
- **Sample Values**: Quick-fill demo data

## API Integration

All endpoints are integrated via the centralized API client (`src/lib/api-client.ts`):

- `GET /drivers/{driver_id}/summary`
- `POST /predict`
- `POST /explain`
- `POST /interventions/recommend`
- `POST /routing/compare`
- `GET /trips/{trip_id}/compare`
- `GET /heatmap`
- `GET /ev/charge-recommendation`
- `GET /leaderboard`

The app gracefully handles backend failures with error states and retry logic.

## Configuration

### Environment Variables

Create a `.env.local` file (optional):

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Default backend URL is `http://localhost:8000`.

## Design Philosophy

- **Modern & Professional**: Sustainability-themed color palette with gradients
- **Hackathon-Ready**: Judges can understand the app in 30 seconds
- **Production-Grade**: Clean code, proper error handling, loading states
- **No Jargon**: User-friendly language throughout
- **Responsive**: Works on desktop, tablet, and mobile

## Browser Support

- Chrome/Edge (recommended)
- Firefox
- Safari

## Troubleshooting

### Backend Connection Issues
- Ensure FastAPI backend is running at `http://localhost:8000`
- Check the backend status indicator in demo controls (should be green)

### Node Version Warnings
- Upgrade to Node.js v20.9.0+ to eliminate warnings
- The app will work with v18.19.1+ but with deprecation notices

### Build Errors
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run dev
```

## Contributing

This is a hackathon project. For production deployment:
1. Configure proper environment variables
2. Set up authentication/authorization
3. Implement rate limiting
4. Add comprehensive error logging
5. Complete Leaflet map integrations for routing and heatmap

## License

MIT

---

**Built for judges to be impressed in <30 seconds.** 🚀🌱
