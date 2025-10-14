# Railway Reservation System - Project Documentation

## Overview
A console-based railway reservation system implemented in C, demonstrating core Data Structures and Algorithms (DSA) concepts. The system provides train booking, cancellation, and management functionality through a menu-driven interface.

**Created:** October 14, 2025  
**Language:** C  
**Compiler:** Clang 14

## Project Architecture

### Core Components
1. **Data Structures**
   - `Train` structure: Stores train information (number, name, route, seats, fare)
   - `Booking` structure: Node in linked list for reservations
   - Train array: Static array of 5 pre-configured trains
   - Booking linked list: Dynamic linked list for managing reservations

2. **Key Features**
   - Train display with availability
   - Ticket booking with auto-seat allocation
   - Booking cancellation with memory cleanup
   - View all bookings (linked list traversal)
   - PNR-based search functionality

### DSA Implementations
- **Arrays**: Train data storage
- **Structures**: Custom data types for Train and Booking
- **Linked Lists**: Dynamic booking management
- **Linear Search**: Train and booking lookup
- **Dynamic Memory**: malloc/free for booking nodes

## Recent Changes
- **Oct 14, 2025**: Initial implementation created
  - Set up C development environment with Clang
  - Implemented core reservation system
  - Added 5 sample trains with different routes
  - Created menu-driven console interface

## File Structure
```
/
├── railway_reservation.c    # Main program file
├── README.md               # User documentation
├── replit.md              # Project documentation
└── .gitignore             # C build artifacts
```

## Running the Project
The program compiles and runs through the configured workflow:
```bash
gcc railway_reservation.c -o railway_reservation && ./railway_reservation
```

## User Preferences
- Stack: C programming (console-based)
- Focus: DSA implementation and demonstration
- Interface: Menu-driven console application
