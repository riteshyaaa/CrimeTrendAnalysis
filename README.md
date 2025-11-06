# Crime View Trend Analytics

A full-stack application for visualizing and analyzing crime trends using React, Express, and TypeScript.

## Prerequisites

Before you begin, ensure you have installed:
- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)

## Project Structure

```
CrimeViewTrendAnalytics/
├── client/               # Frontend React application
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/       # Application pages
│   │   └── lib/         # Utility functions
├── server/              # Backend Express server
│   ├── index.ts         # Server entry point
│   └── routes.ts        # API routes
└── shared/             # Shared types and utilities
    └── schema.ts       # Database schema
```

## Setup Instructions

1. **Clone the repository** (if you haven't already)
   ```bash
   git clone [repository-url]
   cd CrimeViewTrendAnalytics
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Database Setup** (if required)
   ```bash
   npm run db:push
   ```

## Running the Application

### Development Mode

To run the application in development mode with hot-reload:

```bash
# On Windows
set NODE_ENV=development && tsx server/index.ts
```

This will start:
- The backend server on port 5000
- The frontend development server with hot-reload
- Database connections and other services

### Production Mode

1. **Build the application**
   ```bash
   npm run build
   ```
   This command:
   - Builds the React frontend using Vite
   - Bundles the backend server using esbuild
   - Outputs the built files to the `dist` directory

2. **Start the production server**
   ```bash
   # On Windows
   set NODE_ENV=production && node dist/index.js
   ```

The application will be available at:
- Frontend and API: [http://localhost:5000](http://localhost:5000)

## Features

- Interactive crime data visualization
- Map view for geographical crime distribution
- Statistical analysis and trend charts
- Crime data entry and management
- Filtering and search capabilities

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run start` - Start the production server
- `npm run check` - Run TypeScript type checking
- `npm run db:push` - Update database schema

## Technology Stack

- **Frontend**:
  - React
  - TypeScript
  - Vite
  - TailwindCSS
  - React Query
  - Recharts
  - React Leaflet

- **Backend**:
  - Express.js
  - TypeScript
  - Drizzle ORM
  - PostgreSQL (via Neon)

## Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

## Troubleshooting

### Common Issues

1. **Port already in use**
   - Check if another process is using port 5000
   - Kill the process or change the port in server/index.ts

2. **Build errors**
   - Make sure all dependencies are installed
   - Clear the dist directory and rebuild

3. **Database connection issues**
   - Verify database credentials
   - Check network connectivity
   - Ensure database schema is up to date

### Getting Help

If you encounter any issues:
1. Check the error logs
2. Review the documentation
3. Submit an issue on the repository

## License

MIT