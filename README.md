# Event Tracking System

A full-stack web application for creating, managing, and tracking events. Built with Django REST Framework and React.

## Quick Start

### Prerequisites

- Python 3.12+
- Node.js 16+
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create and activate a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install Python dependencies:
```bash
pip install django djangorestframework django-cors-headers
```

4. Run migrations:
```bash
python manage.py migrate
```

5. Start the Django development server:
```bash
python manage.py runserver
```

The backend API will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will be available at `http://localhost:3000`

---

## Architecture Overview

```
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│                 │  HTTP   │                 │  ORM    │                 │
│  React Frontend │◄───────►│  Django REST    │◄───────►│     SQLite      │
│  (TypeScript)   │  JSON   │  Framework      │         │    Database     │
│                 │         │                 │         │                 │
└─────────────────┘         └─────────────────┘         └─────────────────┘
```

### Frontend

- **Framework:** React 19.2.0 with TypeScript
- **UI Library:** Material-UI (MUI) v7
- **HTTP Client:** Axios
- **Date Handling:** date-fns

### Backend

- **Framework:** Django 5.2.9
- **API:** Django REST Framework
- **Database:** SQLite3
- **CORS:** django-cors-headers

### Why This Stack?

| Choice | Rationale |
|--------|-----------|
| Django + DRF | Rapid API development with built-in validation, serialization, and admin interface |
| SQLite | Zero-configuration database, perfect for development and small deployments |
| React + TypeScript | Type safety catches errors early, better IDE support, self-documenting code |
| MUI | Comprehensive accessible components, built-in responsive design, consistent styling |

---

## Data Model

### Event

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | Integer | Auto | Primary key |
| `name` | String (200) | Yes | Event title |
| `description` | Text | Yes | Detailed event description |
| `start_datetime` | DateTime | Yes | When the event starts |
| `end_datetime` | DateTime | Yes | When the event ends |
| `location_type` | Enum | Yes | Either `physical`, `online`, or `hybrid` |
| `location_address` | String (500) | Yes | Address for physical and hybrid events |
| `videoconference_link`| URLField | Yes | Video Conference URL for online and hybrid events |
| `min_attendees` | Integer | No | Minimum number of attendees |
| `max_attendees` | Integer | No | Maximum number of attendees |
| `location_additional_info` | Text | No | Additional location details (parking, accessibility) |
| `preparation_info` | Text | No | What attendees should prepare |
| `created_at` | DateTime | Auto | Record creation timestamp |
| `updated_at` | DateTime | Auto | Last modification timestamp |

### Validation Rules

- End datetime must be after start datetime
- Minimum attendees must be less than maximum attendees
- Physical events require a location address
- Online events require a valid videoconference link URL
- Hybrid events require both location address and videoconference link

---

## API Documentation

Base URL: `http://localhost:8000/api/`

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/events/` | List all events |
| `POST` | `/events/` | Create a new event |
| `GET` | `/events/{id}/` | Retrieve a single event |
| `PUT` | `/events/{id}/` | Update an event |
| `PATCH` | `/events/{id}/` | Partially update an event |
| `DELETE` | `/events/{id}/` | Delete an event |

### Example Requests

#### Create Event
```json
POST /api/events/
{
  "name": "Team Meeting",
  "description": "Monthly team sync",
  "start_datetime": "2024-12-10T10:00:00Z",
  "end_datetime": "2024-12-10T11:00:00Z",
  "location_type": "online",
  "videoconference_link": "https://zoom.us/j/123456789",
  "min_attendees": 5,
  "max_attendees": 20
}
```

#### Response
```json
{
  "id": 1,
  "name": "Team Meeting",
  "description": "Monthly team sync",
  "start_datetime": "2024-12-10T10:00:00Z",
  "end_datetime": "2024-12-10T11:00:00Z",
  "location_type": "online",
  "location_address": "",
  "videoconference_link": "https://zoom.us/j/123456789",
  "min_attendees": 5,
  "max_attendees": 20,
  "location_additional_info": "",
  "preparation_info": "",
  "created_at": "2024-12-01T15:30:00Z",
  "updated_at": "2024-12-01T15:30:00Z"
}
```

---

## Project Structure

```
event-tracking-system/
├── backend/                 # Django backend application
│   ├── config/             # Django project configuration
│   │   ├── settings.py    # Django settings
│   │   ├── urls.py        # Main URL configuration
│   │   ├── wsgi.py        # WSGI configuration
│   │   └── asgi.py        # ASGI configuration
│   ├── events/             # Django app for event management
│   │   ├── models.py      # Event data model
│   │   ├── serializers.py # DRF serializers
│   │   ├── views.py       # API views
│   │   ├── urls.py        # App URL routing
│   │   ├── tests.py       # Backend tests
│   │   └── migrations/    # Database migrations
│   ├── venv/               # Python virtual environment
│   ├── manage.py           # Django management script
│   └── db.sqlite3          # SQLite database
├── frontend/               # React application
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── EventForm.tsx
│   │   │   ├── EventList.tsx
│   │   │   ├── EventCard.tsx
│   │   │   └── DeleteConfirmation.tsx
│   │   ├── types/         # TypeScript type definitions
│   │   └── App.tsx        # Main app component
│   ├── node_modules/       # Node dependencies
│   └── package.json
└── README.md               # Project documentation
```

---

## Development

### Running Tests

#### Backend Tests

The backend includes comprehensive test coverage for models, API endpoints, and serializers:

**Model Tests:**
- Event creation (physical/online/hybrid)
- Validation rules (datetime order, attendee counts)
- Required fields enforcement
- Event ordering

**API Tests:**
- CRUD operations (Create, Read, Update, Delete)
- Validation error handling
- Custom endpoints (e.g., `/api/events/upcoming/`)

**Serializer Tests:**
- Data validation
- Required field enforcement
- Error message formatting

Run backend tests:
```bash
cd backend
python manage.py test
```

#### Frontend Tests

The frontend includes **17 passing tests** across 3 test suites covering React components:

**EventForm Tests (3 tests):**
- Renders create event form with correct title
- Renders edit event form when event data is provided
- Cancel button functionality

**EventCard Tests (9 tests):**
- Event card rendering with event name and description
- Location address display for physical events
- Video conference link display for online events (displays "Join Meeting" button)
- Both address and link display for hybrid events
- Attendee information display (min/max counts)
- View, Edit, and Delete button functionality
- Conditional rendering (no attendee info when not provided)

**DeleteConfirmation Tests (5 tests):**
- Dialog rendering with confirmation title
- Event name display in confirmation message
- Delete button calls onConfirm callback
- Cancel button calls onCancel callback
- Warning message display ("cannot be undone")

**Test Summary:**
- Total: 17 tests passing
- Test Suites: 3 passed
- Coverage: Component rendering, user interactions, conditional rendering

Run frontend tests:
```bash
cd frontend
npm test
```

---

## Accessibility & Responsiveness

### Accessibility Features

- Keyboard navigation support on all interactive elements
- Form labels properly associated with inputs
- ARIA attributes on interactive elements (dialogs, buttons, menus)
- Focus management in modals and forms 

### Responsive Design

- MUI Grid system with breakpoints (xs, sm, md, lg)
- Mobile-friendly layout that adapts to screen size

---

## Future Considerations

### Deployment
- Backend: AWS Elastic Beanstalk or ECS (Fargate) with Gunicorn
- Frontend: AWS S3 + CloudFront (CDN)
- Database: AWS RDS (PostgreSQL)

### Security
- User authentication (login/registration) to protect event management
- Only authenticated users can create, edit, or delete events
- Rate limiting on API endpoints
- HTTPS enforcement

### Scalability
- Redis caching for event listings
- CDN for static assets

### CI/CD
- GitHub Actions for linting, testing, and deployment


## Design Decisions

| Decision | Rationale |
|----------|-----------|
| SQLite over PostgreSQL | Zero-config for demo; would migrate for production |
| No authentication | Focused on core CRUD within time constraint |

---
## License

This project is licensed under the MIT License.
