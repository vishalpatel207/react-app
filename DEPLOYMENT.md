# Deployment Instructions

## Web Deployment (Vercel)

The DreamBridge app is deployed on Vercel and can be accessed at:
https://dreambridge-5e8g4clla-vishalpatel207s-projects.vercel.app

### Deployment Process

1. Export the web build:
   ```
   npx expo export --platform web
   ```

2. This creates a `dist` folder with all static assets

3. Deploy to Vercel using:
   ```
   vercel --prod
   ```

### Automatic Deployment

The project is connected to a GitHub repository for automatic deployments. Every push to the main branch will trigger a new deployment.

## Mobile App

To run the mobile app locally:

1. Install dependencies:
   ```
   npm install
   ```

2. Start the Expo development server:
   ```
   npx expo start
   ```

3. Use the Expo Go app on your mobile device to scan the QR code

### Building Mobile Apps

#### Android
```
npx expo build:android
```

#### iOS
```
npx expo build:ios
```

Note: iOS builds require an Apple Developer account.