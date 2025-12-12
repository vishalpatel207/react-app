# DreamBridge - Connecting Ideas with Investors

DreamBridge is a comprehensive platform that connects innovative idea owners with potential investors, providing a seamless experience for transforming ideas into successful businesses.

## Features Implemented

### 1. Professional Authentication System
- **Role-based Login**: Separate login paths for Idea Owners and Investors
- **User Registration**: Dedicated signup forms for both user types
- **Form Validation**: Client-side validation for all input fields
- **Password Security**: Secure password handling with confirmation

### 2. Comprehensive User Dashboards
- **Idea Owner Dashboard**: Track idea performance, investments, and activities
- **Investor Dashboard**: Monitor portfolio, returns, and market insights
- **Unified Dashboard**: Central hub for both idea owners and investors
- **Quick Actions**: Easy access to key platform features

### 3. Detailed Service Pages
- **Services Overview**: Complete platform feature listings
- **How It Works**: Step-by-step process explanation
- **User Role Features**: Specific capabilities for each user type

### 4. User Profile Management
- **Personal Information**: User details display and management
- **Account Statistics**: Personal metrics and performance data
- **Settings Management**: Notification preferences and controls
- **Security Controls**: Account security features

### 5. Rich Navigation System
- **Intuitive Tab-based Navigation**: Easy switching between main sections
- **Role-based Routing**: Appropriate destinations for each user type
- **Seamless Transitions**: Smooth navigation between screens
- **Clear User Flows**: Logical progression through the application

## Technology Stack

- **Frontend**: React Native with Expo
- **Navigation**: Expo Router (file-based routing)
- **Styling**: NativeWind (Tailwind CSS for React Native) + StyleSheet
- **State Management**: Built-in React state hooks
- **Development Tools**: TypeScript, ESLint

## Key Screens

1. **Home Screen** - Entry point with platform overview and user type selection
2. **Login Screens** - Role-specific authentication portals
3. **Signup Screens** - User registration forms
4. **Services Screen** - Comprehensive service listings
5. **How It Works Screen** - Process explanation and user guide
6. **Profile Screen** - User account management
7. **Dashboards** - Idea Owner and Investor specialized dashboards

## User Flow

### For Idea Owners:
1. Home → "I'm an Idea Owner" → Signup → Login → Idea Owner Dashboard
2. Home → Login → Select "Idea Owner" → Login Form → Idea Owner Dashboard
3. Dashboard → Profile → Profile Management
4. Dashboard → Services → Services Overview
5. Dashboard → How It Works → Process Explanation

### For Investors:
1. Home → "I'm an Investor" → Signup → Login → Investor Dashboard
2. Home → Login → Select "Investor" → Login Form → Investor Dashboard
3. Dashboard → Profile → Profile Management
4. Dashboard → Services → Services Overview
5. Dashboard → How It Works → Process Explanation

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI

### Installation

1. Clone the repository
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npx expo start
   ```

### Running the App
- **Web**: Press `w` in the terminal after starting the server
- **Android**: Press `a` in the terminal after starting the server
- **iOS**: Press `i` in the terminal after starting the server (requires macOS)

## UI/UX Highlights

- **Professional Design**: Clean, modern interface with consistent color scheme
- **Role-based Styling**: Distinct visual identities for Idea Owners (green) and Investors (purple)
- **Responsive Layout**: Adapts to different screen sizes and orientations
- **Intuitive Navigation**: Easy-to-use navigation patterns
- **Visual Feedback**: Loading states, interactive elements, and clear CTAs
- **Accessibility**: Proper contrast ratios and readable typography

## Future Enhancements

- Integration with backend APIs for real authentication
- Advanced analytics and reporting features
- Push notification system
- In-app messaging between users
- Document management system
- Payment integration for transactions
- Real-time data synchronization
- Advanced search and filtering capabilities

## Contributing

Contributions are welcome! Please fork the repository and submit pull requests with your improvements.

## License

This project is proprietary to DreamBridge and should not be distributed without permission.