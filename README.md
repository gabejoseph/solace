# Solace Candidate Assignment

This is a Next.js project bootstrapped with create-next-app. It includes a full-featured advocate directory with server-side search, pagination, and responsive UI.

## Features Implemented

*   **Backend Improvements**
    
    *   Filtering is done in the database via Drizzle ORM queries.
    *   Supports searching by first name, last name, city, degree, specialties, and years of experience.
    *   Pagination is handled server-side to improve performance for large datasets.
    *   Prepared for GIN indexing on JSONB `specialties` for faster searches (if using a real DB).
        
*   **Frontend Improvements**
    
    *   Server-side pagination integrated.
    *   Loading and error states.
    *   Responsive table with horizontal scroll for smaller screens.
    *   Clean, professional styling using Tailwind CSS.
    *   Reset button for search.
    *   Pagination controls with disabled states and hover effects.
        

## Getting Started

Install dependencies:

npm install

Run the development server:

npm run dev

Navigate to [http://localhost:3000](http://localhost:3000/) to see the app in action.

## Database Setup

The app ships with default advocate data to get you started without a database. To connect to a real PostgreSQL database:

Start the database using Docker Compose:

docker compose up -d

Create the solaceassignment database:

docker exec -it <postgres\_container\_name> psql -U postgres -c "CREATE DATABASE solaceassignment;"

Update `.env` with your database URL:

DATABASE\_URL=postgresql://postgres:password@localhost/solaceassignment

Run Drizzle migrations to create tables:

npx drizzle-kit push

Seed the database:

curl -X POST [http://localhost:3000/api/seed](http://localhost:3000/api/seed)

## API

GET /api/advocates?search=&page=&limit=  
Returns a paginated list of advocates. Supports optional search query.

Example request:

curl "[http://localhost:3000/api/advocates?search=John&page=1&limit=5](http://localhost:3000/api/advocates?search=John&page=1&limit=5)"

## Frontend Usage

*   Search for advocates by name, city, degree, specialties, or years of experience.
*   Reset search with the Reset button.
*   Navigate pages using Prev and Next buttons.
*   The table is responsive and scrollable on smaller screens.
    

## Styling

*   Tailwind CSS is used for modern, responsive styling.
*   Table rows highlight on hover.
*   Search input and buttons have hover and focus states.

## Notes / Next Steps

*   For large datasets, consider adding proper GIN indexes for JSONB specialties in PostgreSQL.
*   Further UI/UX improvements could include a card layout for mobile or virtualized rendering for thousands of rows.
    