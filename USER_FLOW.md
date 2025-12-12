# DreamBridge User Flow

## Overview
This document describes the complete user flow for the DreamBridge platform, showing how users navigate through the application from initial access to account creation and platform usage.

## User Journey Map

### 1. Initial Access
```
Home Screen
├── Navigation Bar
│   ├── Login → Role Selection → [Idea Owner Login / Investor Login]
│   ├── Services → Services Page
│   └── How It Works → How It Works Page
├── Main Content
│   ├── Idea Owner Path
│   │   ├── Sign Up → Idea Owner Signup Form → Idea Owner Login
│   │   └── Login → Idea Owner Login Form → Idea Owner Dashboard
│   ├── Investor Path
│   │   ├── Sign Up → Investor Signup Form → Investor Login
│   │   └── Login → Investor Login Form → Investor Dashboard
│   └── How It Works → How It Works Page
└── Features Section
```

### 2. Authentication Flow
```
Login Process
├── General Login Screen
│   ├── Select User Type
│   │   ├── Idea Owner → Idea Owner Login
│   │   └── Investor → Investor Login
│   └── Navigation Options
│       ├── Idea Owner Login → Idea Owner Dashboard
│       └── Investor Login → Investor Dashboard
│
Sign Up Process
├── Idea Owner Signup
│   ├── Registration Form
│   ├── Account Creation
│   └── Redirect to Idea Owner Login
│
└── Investor Signup
    ├── Registration Form
    ├── Account Creation
    └── Redirect to Investor Login
```

### 3. Post-Authentication Flow
```
Authenticated User Experience
├── Idea Owner Dashboard
│   ├── Quick Actions
│   │   ├── My Ideas → Idea Management
│   │   ├── Analytics → Performance Metrics
│   │   ├── Messages → Communication Hub
│   │   └── Profile → User Profile
│   ├── Statistics
│   ├── Recent Activities
│   └── Upcoming Events
│
├── Investor Dashboard
│   ├── Quick Actions
│   │   ├── Investments → Portfolio Management
│   │   ├── Analytics → ROI Tracking
│   │   ├── Messages → Communication Hub
│   │   └── Profile → User Profile
│   ├── Portfolio Statistics
│   ├── Recent Investments
│   └── Market Insights
│
├── Shared Features (Both User Types)
│   ├── Profile Management
│   │   ├── Personal Information
│   │   ├── Account Settings
│   │   ├── Notification Preferences
│   │   └── Security Controls
│   ├── Services Page → Platform Features Overview
│   └── How It Works Page → Process Explanation
```

### 4. Navigation Paths

#### For Idea Owners:
1. Home → "I'm an Idea Owner" → Signup → Login → Dashboard
2. Home → Login → Select "Idea Owner" → Login Form → Dashboard
3. Dashboard → Profile → Profile Management
4. Dashboard → Services → Services Overview
5. Dashboard → How It Works → Process Explanation

#### For Investors:
1. Home → "I'm an Investor" → Signup → Login → Dashboard
2. Home → Login → Select "Investor" → Login Form → Dashboard
3. Dashboard → Profile → Profile Management
4. Dashboard → Services → Services Overview
5. Dashboard → How It Works → Process Explanation

## Screen Dependencies

### Authentication Screens:
- `/login` - General login selection
- `/idea-owner/login` - Idea owner login form
- `/investor/login` - Investor login form
- `/idea-owner/signup` - Idea owner registration
- `/investor/signup` - Investor registration

### Main Application Screens:
- `/idea-owner/dashboard` - Idea owner main dashboard
- `/investor/dashboard` - Investor main dashboard
- `/profile` - User profile management
- `/services` - Platform services overview
- `/how-it-works` - Process explanation
- `/unified-dashboard` - Combined dashboard view

## Data Flow

### User Registration:
1. User fills signup form
2. Form validation occurs client-side
3. Data submitted to backend (simulated)
4. Success message displayed
5. Redirect to respective login screen

### User Login:
1. User enters credentials
2. Form validation occurs client-side
3. Credentials verified (simulated)
4. JWT/session token generated (conceptual)
5. Redirect to respective dashboard

### Dashboard Access:
1. Authenticated user accesses dashboard
2. User data loaded (simulated)
3. Dashboard components rendered
4. Real-time updates (conceptual)
5. User interactions processed

## Error Handling

### Form Validation:
- Required field checks
- Email format validation
- Password strength requirements
- Confirmation matching

### Authentication Errors:
- Invalid credentials
- Account not found
- Account locked/disabled
- Session expired

### Navigation Errors:
- Unauthorized access attempts
- Invalid route requests
- Missing dependencies
- Network connectivity issues

## Future Enhancements

### Backend Integration:
- API connection for real authentication
- Database integration for user data
- Real-time messaging system
- Payment processing gateway

### Advanced Features:
- Push notifications
- Social sharing
- Advanced analytics
- Machine learning recommendations