PEDIATRIC HEALTH PASSPORT - PWA SPECIFICATION
PROJECT OVERVIEW
Progressive Web App (PWA) for tracking pediatric well-child visits and immunizations from birth to 24 months. Parents self-register using child's DOB + Name + Practice Code, then track visits by scanning QR codes at the clinic.
TECH STACK

Framework: React with Vite
Styling: Tailwind CSS
Backend: Firebase (Firestore + Authentication + Hosting)
State Management: React Context API
Routing: React Router
Icons: Lucide React
QR Scanner: html5-qrcode library

FIREBASE CONFIGURATION
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCTm2xfnHeBZ3fJQAS7bnX20o9b5Qny72w",
  authDomain: "kt-passport.firebaseapp.com",
  projectId: "kt-passport",
  storageBucket: "kt-passport.firebasestorage.app",
  messagingSenderId: "128765387125",
  appId: "1:128765387125:web:1027716a864a03c62b733c",
  measurementId: "G-MK35PH41CJ"
};when 
Practice Code: KTDOC2025
Clinic ID: ktdoctor
AUTHENTICATION FLOW

User enters: Child's Name, Date of Birth, Practice Code
System validates practice code matches "KTDOC2025"
Creates anonymous Firebase auth session
Stores child data in Firestore with userId = auth.uid
Uses DOB + Name hash as "login" - if record exists, retrieve it; if not, create new

DATABASE STRUCTURE
Collection: children
javascript{
  childId: "auto-generated-id",
  userId: "firebase-auth-uid",
  childName: "John Doe",
  dateOfBirth: timestamp,
  practiceCode: "KTDOC2025",
  createdAt: timestamp,
  personalInfo: {
    birthWeight: "",
    birthLength: "",
    headCircumference: "",
    bloodType: "",
    allergies: "",
    pediatrician: "",
    practiceName: "",
    parent1: "",
    parent2: ""
  },
  visits: [
    {
      visitType: "newborn", // newborn, 3-5days, 2weeks, 2months, 4months, 6months, 9months, 12months, 15months, 18months, 24months
      completed: false,
      dateCompleted: null,
      measurements: {
        weight: "",
        height: "",
        headCircumference: ""
      },
      notes: ""
    }
    // ... 11 total visit objects
  ],
  immunizations: [
    {
      vaccine: "Hepatitis B",
      dosesRequired: 3,
      dosesCompleted: 0,
      doses: [
        { date: null, lotNumber: "" },
        { date: null, lotNumber: "" },
        { date: null, lotNumber: "" }
      ]
    },
    {
      vaccine: "DTaP",
      dosesRequired: 4,
      dosesCompleted: 0,
      doses: [
        { date: null, lotNumber: "" },
        { date: null, lotNumber: "" },
        { date: null, lotNumber: "" },
        { date: null, lotNumber: "" }
      ]
    },
    {
      vaccine: "Hib",
      dosesRequired: 4,
      dosesCompleted: 0,
      doses: [
        { date: null, lotNumber: "" },
        { date: null, lotNumber: "" },
        { date: null, lotNumber: "" },
        { date: null, lotNumber: "" }
      ]
    },
    {
      vaccine: "Polio (IPV)",
      dosesRequired: 3,
      dosesCompleted: 0,
      doses: [
        { date: null, lotNumber: "" },
        { date: null, lotNumber: "" },
        { date: null, lotNumber: "" }
      ]
    },
    {
      vaccine: "PCV13",
      dosesRequired: 4,
      dosesCompleted: 0,
      doses: [
        { date: null, lotNumber: "" },
        { date: null, lotNumber: "" },
        { date: null, lotNumber: "" },
        { date: null, lotNumber: "" }
      ]
    },
    {
      vaccine: "MMR",
      dosesRequired: 1,
      dosesCompleted: 0,
      doses: [
        { date: null, lotNumber: "" }
      ]
    },
    {
      vaccine: "Varicella",
      dosesRequired: 1,
      dosesCompleted: 0,
      doses: [
        { date: null, lotNumber: "" }
      ]
    },
    {
      vaccine: "Hepatitis A",
      dosesRequired: 1,
      dosesCompleted: 0,
      doses: [
        { date: null, lotNumber: "" }
      ]
    }
  ]
}
Collection: admin
javascript{
  stats: {
    totalFamilies: 0,
    visitCompletionRates: {
      newborn: 0,
      "3-5days": 0,
      "2weeks": 0,
      "2months": 0,
      "4months": 0,
      "6months": 0,
      "9months": 0,
      "12months": 0,
      "15months": 0,
      "18months": 0,
      "24months": 0
    },
    lastUpdated: timestamp
  }
}
QR CODE SYSTEM
Each visit type has a unique QR code containing:
javascript{
  clinicId: "ktdoctor",
  visitType: "2months", // or newborn, 3-5days, etc.
  verificationKey: "SECRET_KEY_2025"
}
11 QR codes total (one per visit type):

newborn
3-5days
2weeks
2months
4months
6months
9months
12months
15months
18months
24months

Parent scans QR code at clinic → App validates → Marks visit complete
USER INTERFACE PAGES
1. LANDING PAGE (/)

Hero section with passport visual
"Get Started" button → Registration
"Returning Family" button → Login
Feature highlights (track visits, immunizations, measurements)
Footer with practice info

2. REGISTRATION PAGE (/register)
Form fields:

Child's First Name
Child's Last Name
Date of Birth (date picker)
Practice Code (text input, validates against "KTDOC2025")
Submit button

Validation:

All fields required
Practice code must match exactly
DOB cannot be in future
DOB should be within 0-24 months for eligibility

On Submit:

Create anonymous Firebase auth
Create child document in Firestore
Initialize all 11 visits as incomplete
Initialize all immunizations with 0 doses completed
Redirect to Dashboard

3. LOGIN PAGE (/login)
Form fields:

Child's First Name
Child's Last Name
Date of Birth
Practice Code

On Submit:

Hash DOB+Name+PracticeCode to find existing record
If found, authenticate and load data
If not found, show error and suggest registration
Redirect to Dashboard

4. DASHBOARD (/dashboard)
Header:

Child's name and age
Navigation menu (Dashboard, Visits, Immunizations, Personal Info, Admin)
Logout button

Progress Overview:

Circular progress indicator showing visits completed (X/11)
Next upcoming visit highlighted
Quick stats: Total visits completed, Immunizations up to date

Quick Actions:

"Scan QR Code" button (opens camera)
"View All Visits" link
"Track Immunizations" link

Recent Activity:

List of last 3 completed visits with dates

5. VISITS PAGE (/visits)
Visit List (11 cards):
Each visit card shows:

Visit age (e.g., "2 MONTHS")
Status badge (Completed ✓ or Pending)
Date completed (if applicable)
"View Details" button

Visit Detail Modal:
When clicking a visit card:

Visit type and date
Measurements section (editable fields):

Weight
Height/Length
Head Circumference


Provider notes (text area)
"Save Changes" button
If not completed: "Scan QR Code" button
If completed: "Completed on [date]" badge

6. SCAN QR CODE PAGE (/scan)

Camera preview
QR code scanner overlay
Instructions: "Position QR code in frame"
Cancel button

On Successful Scan:

Validate QR code data (clinicId, visitType, verificationKey)
Check if visit is already completed
Mark visit as complete with current timestamp
Show success message: "2 Month Visit Completed! ✓"
Redirect to visit detail page to enter measurements

7. IMMUNIZATIONS PAGE (/immunizations)
Vaccine Cards (8 total):
Each vaccine card shows:

Vaccine name
Dose tracker (visual indicators: 1/3, 2/4, etc.)
"Track Dose" button

Track Dose Modal:

Vaccine name
Dose number (auto-increments)
Date administered (date picker)
Lot number (text input)
"Save Dose" button

Visual Design:

Completed doses: green checkmark
Pending doses: gray circle
Progress bar showing overall immunization completion

8. PERSONAL INFO PAGE (/info)
Editable Form:

Birth weight, length, head circumference
Blood type
Allergies (text area)
Pediatrician name
Practice name
Parent/Guardian 1 name
Parent/Guardian 2 name
"Save Changes" button

9. ADMIN DASHBOARD (/admin)
Protected route - requires admin authentication
Stats Overview:

Total registered families
Overall completion rate
Average visits completed per child

Visit Completion Chart:

Bar chart showing completion rates by visit type
Identifies which visits have lowest attendance

Recent Registrations:

List of newest families (last 10)
Child name, registration date

Export Options:

"Export Patient List" button (CSV download)

QR Code Generator:

Button to generate/download all 11 QR codes
Display QR codes with visit labels for printing

DESIGN SYSTEM
Color Palette
css--primary: #3730a3 (indigo-800)
--primary-light: #6366f1 (indigo-500)
--success: #059669 (emerald-600)
--warning: #f59e0b (amber-500)
--error: #dc2626 (red-600)
--background: #f8fafc (slate-50)
--card: #ffffff
--text-primary: #1f2937 (gray-800)
--text-secondary: #6b7280 (gray-500)
--border: #e5e7eb (gray-200)
Typography

Headers: 'Crimson Text', serif (passport aesthetic)
Body: 'Inter', sans-serif
Sizes:

H1: 2.5rem (40px)
H2: 2rem (32px)
H3: 1.5rem (24px)
Body: 1rem (16px)
Small: 0.875rem (14px)



Components
Button Styles:
cssPrimary: bg-primary text-white rounded-lg px-6 py-3
Secondary: bg-white text-primary border-2 border-primary rounded-lg px-6 py-3
Success: bg-success text-white rounded-lg px-6 py-3
Card Style:
cssbg-white rounded-xl shadow-md border border-gray-200 p-6
Progress Indicator:

Circular progress ring
Shows percentage complete
Color transitions: red → yellow → green as progress increases

Visit Status Badge:
cssCompleted: bg-success text-white px-3 py-1 rounded-full text-sm
Pending: bg-gray-200 text-gray-600 px-3 py-1 rounded-full text-sm
RESPONSIVE DESIGN

Mobile-first approach
Breakpoints:

Mobile: 0-640px
Tablet: 641px-1024px
Desktop: 1025px+


Touch-friendly buttons (min 44px height)
Large tap targets for scanning features

PWA FEATURES
Manifest.json
json{
  "name": "Pediatric Health Passport",
  "short_name": "Health Passport",
  "description": "Track your child's health journey from birth to 24 months",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#3730a3",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
Service Worker

Cache static assets
Offline fallback page
Cache-first strategy for UI
Network-first for Firestore data

SECURITY RULES
Firestore Rules (already set up)
javascriptrules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /children/{childId} {
      allow create: if request.auth != null && 
                     request.resource.data.practiceCode == "KTDOC2025" &&
                     request.resource.data.userId == request.auth.uid;
      allow read, update: if request.auth != null && 
                           resource.data.userId == request.auth.uid;
      allow delete: if false;
    }
    
    match /admin/{document=**} {
      allow read: if request.auth != null;
      allow write: if false;
    }
  }
}
IMPLEMENTATION STEPS
Phase 1: Project Setup

Create Vite React project with TypeScript
Install dependencies:

firebase
react-router-dom
tailwindcss
lucide-react
html5-qrcode
date-fns (for date formatting)


Set up Tailwind configuration
Configure Firebase

Phase 2: Core Features

Build authentication system (registration/login)
Create Dashboard with navigation
Implement Visits page with detail modals
Build QR code scanner functionality
Create Immunizations tracker
Personal Info form

Phase 3: Admin & Polish

Admin dashboard with stats
QR code generator
PWA manifest and service worker
Responsive design refinement
Loading states and error handling

Phase 4: Testing & Deployment

Test all user flows
Test QR code scanning with generated codes
Deploy to Firebase Hosting
Generate production QR codes for clinic

FOLDER STRUCTURE
src/
├── components/
│   ├── auth/
│   │   ├── LoginForm.jsx
│   │   └── RegisterForm.jsx
│   ├── dashboard/
│   │   ├── DashboardHeader.jsx
│   │   ├── ProgressCircle.jsx
│   │   └── QuickActions.jsx
│   ├── visits/
│   │   ├── VisitCard.jsx
│   │   ├── VisitDetailModal.jsx
│   │   └── VisitList.jsx
│   ├── immunizations/
│   │   ├── VaccineCard.jsx
│   │   └── DoseModal.jsx
│   ├── scanner/
│   │   └── QRScanner.jsx
│   └── shared/
│       ├── Button.jsx
│       ├── Card.jsx
│       ├── Input.jsx
│       └── Loading.jsx
├── pages/
│   ├── Landing.jsx
│   ├── Register.jsx
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── Visits.jsx
│   ├── Scan.jsx
│   ├── Immunizations.jsx
│   ├── PersonalInfo.jsx
│   └── Admin.jsx
├── context/
│   └── AuthContext.jsx
├── hooks/
│   ├── useAuth.js
│   └── useFirestore.js
├── utils/
│   ├── firebase.js
│   ├── dateHelpers.js
│   └── visitTypes.js
├── App.jsx
└── main.jsx
CONSTANTS & HELPERS
Visit Types Array
javascriptexport const VISIT_TYPES = [
  { id: 'newborn', label: 'NEWBORN', order: 1 },
  { id: '3-5days', label: '3-5 DAYS', order: 2 },
  { id: '2weeks', label: '2 WEEKS', order: 3 },
  { id: '2months', label: '2 MONTHS', order: 4 },
  { id: '4months', label: '4 MONTHS', order: 5 },
  { id: '6months', label: '6 MONTHS', order: 6 },
  { id: '9months', label: '9 MONTHS', order: 7 },
  { id: '12months', label: '12 MONTHS', order: 8 },
  { id: '15months', label: '15 MONTHS', order: 9 },
  { id: '18months', label: '18 MONTHS', order: 10 },
  { id: '24months', label: '24 MONTHS', order: 11 }
];
Vaccine Types Array
javascriptexport const VACCINES = [
  { name: 'Hepatitis B', doses: 3 },
  { name: 'DTaP', doses: 4 },
  { name: 'Hib', doses: 4 },
  { name: 'Polio (IPV)', doses: 3 },
  { name: 'PCV13', doses: 4 },
  { name: 'MMR', doses: 1 },
  { name: 'Varicella', doses: 1 },
  { name: 'Hepatitis A', doses: 1 }
];
ERROR HANDLING

Network errors: Show retry button
Invalid QR codes: Clear error message
Authentication failures: Redirect to login with message
Form validation: Inline error messages
Firestore errors: User-friendly error toasts

LOADING STATES

Skeleton screens for data fetching
Spinner for QR code scanning
Button loading states during save operations
Progress indicators for multi-step processes

ACCESSIBILITY

ARIA labels on all interactive elements
Keyboard navigation support
Focus management in modals
Color contrast ratio ≥ 4.5:1
Screen reader friendly status messages

PERFORMANCE

Lazy load pages with React.lazy()
Debounce form inputs
Optimize Firestore queries (use indexes)
Image optimization for icons
Code splitting by route

DEPLOYMENT INSTRUCTIONS
bash# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize hosting
firebase init hosting

# Build production
npm run build

# Deploy
firebase deploy --only hosting
TESTING CHECKLIST

 Registration with valid practice code
 Registration with invalid practice code (should fail)
 Login with existing account
 Login with non-existent account (should fail)
 Scan valid QR code marks visit complete
 Scan invalid QR code shows error
 Cannot scan same visit twice
 Update visit measurements and notes
 Track immunization doses
 Update personal information
 Progress indicator updates correctly
 Logout clears session
 Admin dashboard displays stats
 Mobile responsive on all pages
 PWA installs correctly
 Works offline (cached pages)

POST-LAUNCH ENHANCEMENTS (Future)

Push notifications for upcoming visits
Email reminders
Export passport to PDF
Multi-language support (Spanish)
Integration with Dr. De Silva newborn classes
SMS reminders via Twilio
Advanced analytics dashboard
Parent community forum


NOTES FOR CLAUDE CODE

Use functional React components with hooks
Implement proper error boundaries
Follow React best practices (useCallback, useMemo where appropriate)
Write clean, commented code
Use TypeScript for type safety
Create reusable components
Implement proper loading and error states
Make UI intuitive and user-friendly
Test QR scanner thoroughly
Ensure mobile-first responsive design