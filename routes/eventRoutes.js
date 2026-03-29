const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middlewares/authMiddleware');
const { validateRequest, eventSchema } = require('../middlewares/validator');

const {  createEvent,  deleteEvent,  getAllEvents } =
 require('../controllers/eventController');

router.get('/', getAllEvents);


router.post('/', 
    protect, 
    authorize('Organizer', 'Admin'), 
    validateRequest(eventSchema), 
    createEvent
);

router.delete('/:id', protect, authorize('Admin'), deleteEvent);

module.exports = router;