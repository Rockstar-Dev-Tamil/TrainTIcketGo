# Railway Reservation System (DSA in C)

A console-based railway reservation system implemented in C, demonstrating core Data Structures and Algorithms concepts.

## Features

- **Train Management**: Pre-loaded train data with details (number, name, route, fare)
- **Ticket Booking**: Book tickets with automatic seat allocation
- **Ticket Cancellation**: Cancel bookings with PNR and automatic seat release
- **View Bookings**: Display all current reservations
- **Search Functionality**: Search bookings by PNR number
- **Menu-driven Interface**: Easy-to-use console interface

## Data Structures Used

1. **Structures**: Custom `Train` and `Booking` structures to store train and passenger data
2. **Arrays**: Static array to store train information
3. **Linked List**: Singly linked list for dynamic booking management
4. **Pointers**: Dynamic memory allocation for booking nodes

## Key Algorithms

- **Linear Search**: Find train by train number
- **Linked List Traversal**: Navigate through bookings
- **Linked List Insertion**: Add new bookings at the end
- **Linked List Deletion**: Remove bookings and free memory
- **Sequential Search**: Find booking by PNR

## How to Run

The program is configured to run automatically. Click the "Run" button or use:

```bash
gcc railway_reservation.c -o railway_reservation && ./railway_reservation
```

## Usage

1. **Display Trains**: View all available trains with their details
2. **Book Ticket**: Select a train, enter passenger details, get PNR
3. **Cancel Ticket**: Enter PNR to cancel booking and get refund
4. **View Bookings**: See all current reservations
5. **Search**: Find booking details using PNR number
6. **Exit**: Clean up memory and exit program

## Sample Trains

- **101** - Rajdhani Express (Delhi → Mumbai)
- **102** - Shatabdi Express (Delhi → Chandigarh)
- **103** - Duronto Express (Kolkata → Delhi)
- **104** - Garib Rath (Mumbai → Bangalore)
- **105** - Jan Shatabdi (Chennai → Hyderabad)

## Memory Management

The program uses proper memory management with:
- `malloc()` for dynamic allocation of booking nodes
- `free()` for deallocating memory on cancellation
- Complete cleanup on program exit
