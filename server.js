const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

class BookingNode {
    constructor(pnr, passengerName, age, trainNumber, seatNumber) {
        this.pnr = pnr;
        this.passengerName = passengerName;
        this.age = age;
        this.trainNumber = trainNumber;
        this.seatNumber = seatNumber;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
    }

    insert(booking) {
        const newNode = new BookingNode(
            booking.pnr,
            booking.passengerName,
            booking.age,
            booking.trainNumber,
            booking.seatNumber
        );

        if (!this.head) {
            this.head = newNode;
        } else {
            let current = this.head;
            while (current.next) {
                current = current.next;
            }
            current.next = newNode;
        }
        return newNode;
    }

    delete(pnr) {
        if (!this.head) return null;

        if (this.head.pnr === pnr) {
            const deleted = this.head;
            this.head = this.head.next;
            return deleted;
        }

        let current = this.head;
        let prev = null;

        while (current && current.pnr !== pnr) {
            prev = current;
            current = current.next;
        }

        if (!current) return null;

        prev.next = current.next;
        return current;
    }

    find(pnr) {
        let current = this.head;
        while (current) {
            if (current.pnr === pnr) {
                return current;
            }
            current = current.next;
        }
        return null;
    }

    toArray() {
        const result = [];
        let current = this.head;
        while (current) {
            result.push({
                pnr: current.pnr,
                passengerName: current.passengerName,
                age: current.age,
                trainNumber: current.trainNumber,
                seatNumber: current.seatNumber
            });
            current = current.next;
        }
        return result;
    }
}

const trains = [
    { trainNumber: 101, trainName: "Rajdhani Express", source: "Delhi", destination: "Mumbai", totalSeats: 50, availableSeats: 50, fare: 1500.0 },
    { trainNumber: 102, trainName: "Shatabdi Express", source: "Delhi", destination: "Chandigarh", totalSeats: 50, availableSeats: 50, fare: 800.0 },
    { trainNumber: 103, trainName: "Duronto Express", source: "Kolkata", destination: "Delhi", totalSeats: 50, availableSeats: 50, fare: 1200.0 },
    { trainNumber: 104, trainName: "Garib Rath", source: "Mumbai", destination: "Bangalore", totalSeats: 50, availableSeats: 50, fare: 900.0 },
    { trainNumber: 105, trainName: "Jan Shatabdi", source: "Chennai", destination: "Hyderabad", totalSeats: 50, availableSeats: 50, fare: 600.0 }
];

const seatOccupied = {};
trains.forEach(train => {
    seatOccupied[train.trainNumber] = new Array(train.totalSeats).fill(false);
});

const bookingsList = new LinkedList();
let pnrCounter = 1000;

app.get('/api/trains', (req, res) => {
    res.json(trains);
});

app.get('/api/bookings', (req, res) => {
    res.json(bookingsList.toArray());
});

app.get('/api/bookings/:pnr', (req, res) => {
    const pnr = parseInt(req.params.pnr);
    const booking = bookingsList.find(pnr);
    
    if (!booking) {
        return res.status(404).json({ error: 'Booking not found' });
    }
    
    const train = trains.find(t => t.trainNumber === booking.trainNumber);
    res.json({ ...booking, train });
});

app.post('/api/book', (req, res) => {
    const { trainNumber, passengerName, age } = req.body;
    
    if (!trainNumber || !passengerName || !age) {
        return res.status(400).json({ error: 'Missing required fields' });
    }
    
    const train = trains.find(t => t.trainNumber === trainNumber);
    
    if (!train) {
        return res.status(404).json({ error: 'Train not found' });
    }
    
    if (train.availableSeats <= 0) {
        return res.status(400).json({ error: 'No seats available' });
    }
    
    let seatNumber = -1;
    for (let i = 0; i < train.totalSeats; i++) {
        if (!seatOccupied[trainNumber][i]) {
            seatNumber = i + 1;
            seatOccupied[trainNumber][i] = true;
            break;
        }
    }
    
    if (seatNumber === -1) {
        return res.status(500).json({ error: 'Internal error: No available seats' });
    }
    
    const pnr = pnrCounter++;
    const booking = {
        pnr,
        passengerName,
        age,
        trainNumber,
        seatNumber
    };
    
    bookingsList.insert(booking);
    train.availableSeats--;
    
    res.json({ 
        success: true, 
        booking: { ...booking, train }
    });
});

app.delete('/api/bookings/:pnr', (req, res) => {
    const pnr = parseInt(req.params.pnr);
    const deleted = bookingsList.delete(pnr);
    
    if (!deleted) {
        return res.status(404).json({ error: 'Booking not found' });
    }
    
    const train = trains.find(t => t.trainNumber === deleted.trainNumber);
    if (train) {
        train.availableSeats++;
        seatOccupied[deleted.trainNumber][deleted.seatNumber - 1] = false;
    }
    
    res.json({ 
        success: true, 
        message: 'Booking cancelled successfully',
        refund: train ? train.fare : 0
    });
});

app.get('/api/seats/:trainNumber', (req, res) => {
    const trainNumber = parseInt(req.params.trainNumber);
    const train = trains.find(t => t.trainNumber === trainNumber);
    
    if (!train) {
        return res.status(404).json({ error: 'Train not found' });
    }
    
    const seats = seatOccupied[trainNumber].map((occupied, index) => ({
        seatNumber: index + 1,
        occupied
    }));
    
    res.json({ train, seats });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Railway Reservation Backend running on port ${PORT}`);
    console.log(`API endpoints available at http://localhost:${PORT}/api`);
});
