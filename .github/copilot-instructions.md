<!-- Copilot Customization for Alumni Hub Web Application -->

# Alumni Hub - Copilot Instructions

## Project Overview
Alumni Hub is an AngularJS-based web application demonstrating alumni networking features including authentication, dashboard, events, profile management, calendar, directory, and chat functionality.

## Project Structure
- **Frontend Framework**: AngularJS 1.8.2
- **UI Library**: Angular Material 1.2.5
- **Architecture**: MVC (Model-View-Controller)
- **Entry Point**: `src/index.html`
- **Main App**: `src/app/app.js`

## Key Directories
- `src/app/controllers/` - Page controllers
- `src/app/services/` - Business logic services
- `src/app/views/` - HTML templates
- `src/assets/css/` - Styling
- `src/assets/images/` - Image resources

## Development Guidelines

### Adding New Features
1. Create controller in `src/app/controllers/`
2. Add route in `src/app/app.js`
3. Create HTML template in `src/app/views/`
4. Add service if needed in `src/app/services/`

### Modifying Services
- **AuthService.js**: Handle authentication logic
- **DataService.js**: Manage sample data

### Styling
- Modify `src/assets/css/style.css` for global styles
- Mobile-first responsive design approach
- Use existing CSS classes for consistency

### Running the Application
```bash
cd src
python -m http.server 8000
# or
npm install -g http-server
http-server . -p 8000
```

## Routing Structure
Implemented in `src/app/app.js`:
- `/login` - Login page
- `/signup` - Registration page
- `/dashboard` - Main dashboard
- `/notifications` - Notifications list
- `/news` - News and updates
- `/profile` - User profile
- `/calendar` - Event calendar
- `/events` - Events listing
- `/event-details/:eventId` - Event details
- `/directory` - Alumni directory
- `/chat` - Chat interface

## Dependencies
Located in `package.json`:
- AngularJS 1.8.2 (from CDN)
- Angular Route 1.8.2
- Angular Animate 1.8.2
- Angular Material 1.2.5
- Angular Aria 1.8.2
- Angular Messages 1.8.2

## Authentication Notes
- Demo mode uses localStorage
- No real backend API calls
- Sessions persist during browser session
- AuthService manages all auth logic

## Sample Data
Test data is provided in `DataService.js`:
- Events with registration
- Alumni profiles
- Notifications
- News articles
- Chat threads

All data can be easily replaced with real API calls.

## Important Notes
- This is a demonstration project
- No CRUD operations to backend
- Focus on navigation and UI/UX
- Ready for backend integration

## Common Tasks

### Add New Page
1. Create controller: `src/app/controllers/PageNameController.js`
2. Add route in `src/app/app.js`
3. Create template: `src/app/views/page-name.html`
4. Add navigation link in relevant views

### Modify Styling
- Edit `src/assets/css/style.css`
- Use responsive media queries for mobile
- Follow existing naming conventions

### Add Sample Data
- Edit `src/app/services/DataService.js`
- Add new arrays/objects for data
- Return them in factory object

---
