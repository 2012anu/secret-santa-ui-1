# Secret Santa Game

A web application for automating Secret Santa assignments for Company "Acme". The system randomly assigns secret children to employees while respecting constraints like avoiding self-assignment and preventing repetitive assignments from previous years.

## Features

- **CSV/Excel Support**: Upload employee lists in CSV or Excel format
- **Previous Year Constraints**: Optionally upload previous year's assignments to avoid repetitive pairings
- **Random Assignment**: Generates random, valid Secret Santa pairings
- **Export Results**: Download assignments as CSV or Excel files
- **History Management**: View, download, and delete past assignments
- **Modern UI**: React-based responsive interface

## Project Structure

```
santa/
├── server/                 # Backend Node.js API
│   └── src/
│       ├── config/         # Environment configuration
│       ├── controllers/    # Request handlers
│       ├── middleware/     # Express middleware
│       ├── routes/         # API route definitions
│       ├── services/       # Business logic
│       ├── tests/          # Unit tests
│       └── utils/          # Utility functions
├── ui/                     # Frontend React application
│   └── src/
│       ├── components/     # React components
│       ├── config/         # App configuration
│       ├── hooks/          # Custom React hooks
│       ├── services/       # API client
│       └── utils/          # Utility functions
└── README.md
```

## Requirements

- Node.js v18+ 
- npm or yarn

## Installation

### Backend Setup

```bash
cd server
npm install
```

### Frontend Setup

```bash
cd ui
npm install
```

## Configuration

### Backend Environment Variables

Create a `.env` file in the `server` directory:

```env
PORT=3002
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
LOG_LEVEL=DEBUG
DATA_DIR=./data
```

## Running the Application

### Start Backend Server

```bash
cd server
npm run dev      # Development mode with hot reload
# or
npm start        # Production mode
```

The API will be available at `http://localhost:3002`

### Start Frontend

```bash
cd ui
npm start
```

The UI will be available at `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/secret-santa/assign` | Upload employee file and generate assignments |
| `POST` | `/api/secret-santa/assign-with-previous` | Upload with previous year file |
| `GET` | `/api/secret-santa/download/:year?format=csv` | Download assignments (csv/xlsx) |
| `GET` | `/api/secret-santa/history` | Get all assignment history |
| `GET` | `/api/secret-santa/years` | Get available years |
| `GET` | `/api/secret-santa/years/:year` | Get specific year assignments |
| `DELETE` | `/api/secret-santa/years/:year` | Delete year assignments |

## Input File Format

### Employee List (CSV/Excel)

| Employee_Name | Employee_EmailID |
|---------------|------------------|
| John Doe | john.doe@acme.com |
| Jane Smith | jane.smith@acme.com |

### Previous Year Assignments (CSV/Excel)

| Employee_Name | Employee_EmailID | Secret_Child_Name | Secret_Child_EmailID |
|---------------|------------------|-------------------|----------------------|
| John Doe | john.doe@acme.com | Jane Smith | jane.smith@acme.com |

## Output Format

The generated assignments file contains:

| Employee_Name | Employee_EmailID | Secret_Child_Name | Secret_Child_EmailID |
|---------------|------------------|-------------------|----------------------|
| John Doe | john.doe@acme.com | Bob Wilson | bob.wilson@acme.com |

## Running Tests

```bash
cd server
npm install           # Install dependencies including vitest
npm test              # Run tests once
npm run test:watch    # Run tests in watch mode
```

## Algorithm

The Secret Santa assignment uses a **derangement algorithm** ensuring:

1. **No self-assignment**: An employee cannot be their own Secret Santa
2. **Previous year constraint**: An employee won't have the same Secret Child as in the past 3 years
3. **One-to-one mapping**: Each employee gives to exactly one person and receives from exactly one person

## Error Handling

The application handles:
- Invalid file formats
- Missing required fields
- Duplicate email addresses
- Impossible assignment scenarios
- File upload errors

## Architecture Principles

- **Modularity**: Separate concerns into services, controllers, and utilities
- **Extensibility**: Easy to add new constraints or features
- **Error Handling**: Comprehensive error classes and middleware
- **Logging**: Detailed logging throughout the application
- **Testing**: Unit tests for core business logic

## Technologies Used

### Backend
- Node.js with Express
- xlsx library for file parsing
- Multer for file uploads
- Vitest for testing

### Frontend
- React 19
- Modern functional components with hooks
- CSS with responsive design

## License

MIT
