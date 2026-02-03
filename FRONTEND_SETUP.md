# Frontend Setup and Execution Guide

This document provides instructions for setting up and running the Rently frontend application.

## Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

## Installation

Navigate to the frontend directory and install dependencies:

```bash
cd frontend
npm install
```

## Running the Frontend

### Option 1: Development Mode (Web)

For development with hot-reload on web:

```bash
npx expo start --web
```

This will start the Expo development server and open the app in your browser.

### Option 2: Production Build (Web)

To create an optimized production build for web:

```bash
# Build the web application
npx expo export:web

# Serve the built application
cd web-build
python3 -m http.server 8080
```

Then open your browser and navigate to `http://localhost:8080`

### Option 3: Mobile Platforms

For iOS (requires macOS and Xcode):
```bash
npx expo start --ios
```

For Android (requires Android Studio and SDK):
```bash
npx expo start --android
```

## Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Start the app on Android
- `npm run ios` - Start the app on iOS
- `npm run web` - Start the app in web browser
- `npm run build` - Create a production web build

## Features

The frontend application includes:
- User authentication (Login/Sign Up)
- Property listing management
- Tenant management
- Search functionality
- Settings configuration
- Face ID authentication support

## Technology Stack

- **Framework**: React Native with Expo (~48.0.0)
- **Navigation**: React Navigation (Stack Navigator)
- **HTTP Client**: Axios
- **UI Components**: Expo Vector Icons
- **Image Handling**: Expo Image Picker

## Troubleshooting

### Cannot connect to Expo servers

If you see connectivity issues with Expo servers, use the web build option instead:
```bash
npx expo export:web
cd web-build
python3 -m http.server 8080
```

### Dependencies installation fails

Clear npm cache and retry:
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## Project Structure

```
frontend/
├── App.js                 # Entry point
├── src/
│   ├── navigation/        # Navigation configuration
│   ├── screens/          # Screen components
│   │   ├── Owner/        # Owner-specific screens
│   │   ├── Tenant/       # Tenant-specific screens
│   │   └── Settings/     # Settings screens
│   ├── services/         # API services
│   ├── themes/           # Theme configuration
│   ├── utils/            # Utility functions
│   └── models/           # Data models
├── components/           # Reusable components
└── package.json          # Dependencies and scripts
```

## Backend Connection

The frontend expects a backend API to be running. See the main README.md for backend setup instructions.

Default backend URL: `http://localhost:3000` (can be configured in the service layer)
