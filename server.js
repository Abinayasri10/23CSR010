// 1. Define the Object Structure using OOP
class AppointmentManager {
    constructor() {
        // Our in-memory data store (acting as a basic queue/array structure)
        this.appointments = [];
    }

    // Method to add an appointment
    createAppointment(patientName, symptoms, priority) {
        const newAppointment = {
            id: Date.now().toString(), // Simple unique ID generation
            patientName,
            symptoms,
            priority: priority || "Normal", // "Critical" or "Normal"
            status: "Pending", // Pending, Completed, Cancelled
            createdAt: new Date()
        };
        this.appointments.push(newAppointment);
        return newAppointment;
    }

    // Method to get all appointments with optional filtering (Data Manipulation)
    getAllAppointments(statusFilter) {
        if (statusFilter) {
            return this.appointments.filter(app => app.status.toLowerCase() === statusFilter.toLowerCase());
        }
        return this.appointments;
    }

    // Data Structure Logic: Get the next Critical patient up next
    getNextCriticalPatient() {
        return this.appointments.find(app => app.priority === "Critical" && app.status === "Pending");
    }

    // Method to update status (PUT logic)
    updateStatus(id, newStatus) {
        const appointment = this.appointments.find(app => app.id === id);
        if (appointment) {
            appointment.status = newStatus;
            return appointment;
        }
        return null;
    }
}

// Instantiate the manager to use inside our routes
const manager = new AppointmentManager();



const express = require('express');
const app = express();

// CRITICAL MIDDLEWARE: Ensures Express can read JSON bodies sent from Postman
app.use(express.json());

// 1. POST Endpoint - Create an Appointment
app.post('/api/appointments', (req, res) => {
    const { patientName, symptoms, priority } = req.body;

    // Direct Input Validation
    if (!patientName || !symptoms) {
        return res.status(400).json({ error: "Patient name and symptoms are required fields." });
    }

    const appointment = manager.createAppointment(patientName, symptoms, priority);
    res.status(201).json({ message: "Appointment booked successfully", data: appointment });
});

// 2. GET Endpoint - Fetch all appointments (supports ?status=Pending query parameter)
app.get('/api/appointments', (req, res) => {
    const { status } = req.query;
    const list = manager.getAllAppointments(status);
    res.status(200).json(list);
});

// 3. GET Endpoint - Custom algorithmic route to find the next critical patient
app.get('/api/appointments/next-critical', (req, res) => {
    const criticalPatient = manager.getNextCriticalPatient();
    if (!criticalPatient) {
        return res.status(404).json({ message: "No critical pending appointments found." });
    }
    res.status(200).json(criticalPatient);
});

// 4. PUT Endpoint - Update appointment status
app.put('/api/appointments/:id', (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
        return res.status(400).json({ error: "Status field is required." });
    }

    const updated = manager.updateStatus(id, status);
    if (!updated) {
        return res.status(404).json({ error: "Appointment not found." });
    }

    res.status(200).json({ message: "Status updated successfully", data: updated });
});

// Start the server
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Medical Server running smoothly on port ${PORT}`);
});
