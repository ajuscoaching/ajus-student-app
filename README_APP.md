# Ajus Student App

A mobile-first Progressive Web App (PWA) for students to access their learning materials including YouTube videos and PDF documents.

## Features

- 📱 **Mobile-First Design** - Optimized for mobile devices with responsive layout
- 🔐 **Simple Login** - No password required, just Student ID and Roll Number
- 📚 **Organized Content** - Filter by Module → Class → Subject → Chapter → Section
- 🎥 **Video Learning** - Watch YouTube videos embedded in the app
- 📄 **PDF Viewer** - Read PDF documents within the app
- 📊 **Activity Tracking** - All user actions are logged for analytics
- 💾 **Offline Support** - PWA features with service worker caching
- 🏠 **Installable** - Add to home screen for app-like experience

## Setup

### 1. Configure API Endpoints

Create a `.env` file in the root directory:

```env
VITE_GOOGLE_DATA_API=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
VITE_GOOGLE_LOG_API=https://script.google.com/macros/s/YOUR_LOG_SCRIPT_ID/exec
```

Replace `YOUR_SCRIPT_ID` and `YOUR_LOG_SCRIPT_ID` with your actual Google Apps Script deployment IDs.

### 2. API Response Format

#### Data API Response (`VITE_GOOGLE_DATA_API`)

Expected response format:

```json
{
  "success": true,
  "data": {
    "modules": [
      {
        "id": "module1",
        "name": "Foundation Course",
        "classes": [
          {
            "id": "class1",
            "name": "Class 10",
            "subjects": [
              {
                "id": "subject1",
                "name": "Mathematics",
                "chapters": [
                  {
                    "id": "chapter1",
                    "name": "Algebra Basics",
                    "sections": [
                      {
                        "id": "section1",
                        "name": "Introduction to Algebra",
                        "type": "youtube",
                        "url": "https://www.youtube.com/watch?v=VIDEO_ID"
                      },
                      {
                        "id": "section2",
                        "name": "Practice Problems",
                        "type": "pdf",
                        "url": "https://example.com/document.pdf"
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
}
```

Error response:

```json
{
  "error": "Invalid student credentials"
}
```

#### Log API (`VITE_GOOGLE_LOG_API`)

The app sends POST requests with this payload:

```json
{
  "studentId": "STU123",
  "event": "OPEN_SECTION",
  "module": "module1",
  "class": "class1",
  "subject": "subject1",
  "chapter": "chapter1",
  "section": "section1"
}
```

Event types:
- `LOGIN` - Student logs in
- `OPEN_CHAPTER` - Student opens a chapter
- `OPEN_SECTION` - Student opens a section
- `FINISH_SECTION` - Student marks a section as complete

### 3. Install Dependencies

```bash
npm install
```

### 4. Run Development Server

```bash
npm run dev
```

### 5. Build for Production

```bash
npm run build
```

The production build will include PWA assets and service worker for offline functionality.

## Project Structure

```
src/
├── components/       # Reusable UI components (shadcn/ui)
├── context/         # React Context (StudentContext)
├── lib/            # Utility functions and API helpers
│   ├── api.ts      # API functions
│   └── config.ts   # Configuration
├── pages/          # Application pages
│   ├── Login.tsx   # Login page
│   ├── Dashboard.tsx # Main dashboard
│   └── Viewer.tsx  # Content viewer
├── types/          # TypeScript type definitions
│   └── student.ts  # Student data types
└── App.tsx         # Main app component with routing
```

## Usage

### For Students

1. **Login**: Enter your Student ID and Roll Number
2. **Navigate**: Select Module → Class → Subject to see chapters
3. **Learn**: Click on any chapter to see its sections
4. **View Content**: Click on a section to watch videos or read PDFs
5. **Track Progress**: Mark sections as done when completed

### Installing as App

On mobile devices:
- **Android**: Tap the menu (⋮) → "Install app" or "Add to Home screen"
- **iOS**: Tap Share (□↑) → "Add to Home Screen"

## Technology Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **State Management**: React Context API
- **HTTP Client**: Axios
- **PWA**: vite-plugin-pwa with Workbox
- **Icons**: Lucide React

## PWA Features

- ✅ Installable on mobile and desktop
- ✅ Offline support with service worker
- ✅ Caching strategy for videos and PDFs
- ✅ App-like experience with custom splash screen
- ✅ Optimized for mobile devices

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Android)

## License

Proprietary - All rights reserved
