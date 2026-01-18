# Personal Project

A React-based project management application built with Vite. This app allows users to view, create, and manage projects with a clean and intuitive interface.

## Features

- View a list of projects with details
- Add new projects through a form
- Display project information including title, description, and status
- Responsive component-based architecture
- Unit tests for core components
- Fast development with Vite and Hot Module Replacement (HMR)

## Project Structure

```
src/
├── components/           # React components
│   ├── Header.jsx       # Application header
│   ├── ProjectForm.jsx  # Form for adding new projects
│   ├── ProjectItem.jsx  # Individual project display
│   └── ProjectList.jsx  # List of all projects
├── _tests_/             # Unit tests
│   ├── App.test.jsx
│   ├── ProjectForm.test.jsx
│   └── ProjectList.test.jsx
├── App.jsx              # Main application component
├── main.jsx             # Application entry point
├── sample-data.js       # Sample project data
├── App.css              # Application styles
└── index.css            # Global styles
```

## Installation

1. Clone or download this repository
2. Navigate to the project directory:
   ```bash
   cd SPA-Project-Manager
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## Running the Project

### Development Server

To start the development server with hot module replacement:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the next available port).

## Testing

Run the unit tests:

```bash
npm test
```

Tests use Vitest with React Testing Library and cover the main components.

## Linting

To check code quality with ESLint:

```bash
npm run lint
```

## Technologies Used

- React 19.2
- Vite 7.2 (fast build tool and dev server)
- Vitest (unit testing framework)
- React Testing Library (testing utilities)
- ESLint (code quality)

## Development Notes

- The app uses React hooks (useState) for state management
- Components are modular and reusable
- Hot Module Replacement is enabled for instant updates during development
- The app loads with sample project data on initialization
