# Railway Reservation System - Project Documentation

## Overview
A modern web-based railway reservation system with a graphical user interface, demonstrating core Data Structures and Algorithms (DSA) concepts. Built with React frontend and Node.js/Express backend, featuring real-time booking, cancellation, and search functionality.

**Created:** October 14, 2025  
**Updated:** October 14, 2025  
**Stack:** React + Node.js/Express (Fullstack JavaScript)

## Project Architecture

### Backend (Node.js/Express)
1. **Data Structures**
   - `BookingNode` class: Linked list node with booking data
   - `LinkedList` class: Complete linked list implementation
   - Train array: Static array of train objects
   - Seat tracking: 2D array for seat occupancy per train

2. **API Endpoints**
   - `GET /api/trains` - Retrieve all trains
   - `GET /api/bookings` - Get all bookings (linked list traversal)
   - `GET /api/bookings/:pnr` - Search booking (linear search)
   - `POST /api/book` - Create booking (linked list insertion)
   - `DELETE /api/bookings/:pnr` - Cancel booking (linked list deletion)
   - `GET /api/seats/:trainNumber` - Get seat availability

### Frontend (React)
1. **Components**
   - Main App component with tab-based navigation
   - Train display grid with real-time availability
   - Booking form with train selection
   - Bookings table with cancel functionality
   - PNR search with detailed booking view

2. **Features**
   - Responsive design with modern UI
   - Real-time state management
   - Form validation and error handling
   - Success/error message notifications

### DSA Implementations
- **Linked Lists**: Custom implementation for dynamic booking management
  - Insert at end
  - Delete by PNR
  - Linear search
  - Traversal to array conversion
- **Arrays**: Train storage and seat tracking matrices
- **Linear Search**: Finding trains and bookings
- **Dynamic Operations**: Node creation/deletion with proper memory management

## Recent Changes
- **Oct 14, 2025**: Converted from C to web-based application
  - Migrated from console-based C to React + Node.js
  - Implemented custom LinkedList class in JavaScript
  - Created modern web UI with React
  - Set up Express backend with RESTful API
  - Added real-time seat tracking and booking management
  - Configured Vite for React development
  - Set up concurrent server/client workflow

## File Structure
```
/
├── server.js              # Express backend with DSA logic
├── client/                # React frontend application
│   ├── src/
│   │   ├── App.jsx       # Main React component
│   │   ├── App.css       # Styling
│   │   └── main.jsx      # React entry point
│   ├── vite.config.js    # Vite configuration (host: 0.0.0.0)
│   └── package.json      # Client dependencies
├── package.json          # Root package with run scripts
├── README.md            # User documentation
└── replit.md           # This file
```

## Running the Project
The application runs with a single command:
```bash
npm run dev
```

This starts:
- Backend server on port 3000 (API endpoints)
- Frontend development server on port 5000 (user interface)

Both run concurrently using the `concurrently` package.

## Key Technologies
- **Runtime**: Node.js 20
- **Backend**: Express.js, CORS
- **Frontend**: React, Vite
- **Build Tool**: Vite (configured for host 0.0.0.0:5000)
- **Dev Tools**: Concurrently for parallel processes

## User Preferences
- Stack: Fullstack JavaScript (React + Express)
- Focus: DSA implementation with modern web GUI
- Interface: Web-based with responsive design
- Architecture: Client-server with RESTful API

## DSA Learning Points
This project demonstrates:
1. Linked list implementation in JavaScript
2. Array-based data storage and manipulation
3. Linear search algorithms
4. Dynamic data structure operations
5. State management in web applications
6. RESTful API design with data structures
