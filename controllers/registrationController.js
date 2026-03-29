const Event = require('../models/Event');
const Registration = require('../models/Registration');

exports.registerForEvent = async (req, res) => {
    try {
        const eventId = req.params.id;
        const userId = req.user.id; 
        const event = await Event.findById(eventId);
        if (!event || event.status === 'Closed') {
            return res.status(404).json({ message: "Event not found or closed" }); 
        }

        const existingRegistration = await Registration.findOne({ 
            event: eventId, 
            user: userId 
        });
        if (existingRegistration) {
            return res.status(400).json({ message: "You are already registered for this event" }); 
        }
        if (event.availableSeats <= 0) {
            return res.status(400).json({ message: "No seats available" }); 
        }

        const newRegistration = new Registration({ 
            event: eventId, 
            user: userId 
        });
        
        await newRegistration.save();

       
        event.availableSeats -= 1;
        await event.save();

        res.status(201).json({ message: "Registered successfully", registration: newRegistration });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};