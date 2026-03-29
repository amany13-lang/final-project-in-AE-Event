const Joi = require('joi');
const validateRequest = (schema) => {
    return (req, res, next) => {
        const { error } = schema.validate(req.body, { abortEarly: false }); 
        if (error) {
            const errorMessage = error.details.map(detail => detail.message).join(', ');
            return res.status(400).json({ message: errorMessage });
        }
        next();
    };
};
const eventSchema = Joi.object({
    title: Joi.string().min(3).max(100).required(),
    description: Joi.string().max(500),
    date: Joi.date().greater('now').required(), 
    capacity: Joi.number().integer().min(1).required(),
    availableSeats: Joi.number().integer().min(0).max(Joi.ref('capacity')).required(),
    status: Joi.string().valid('Draft', 'Pending', 'Published', 'Closed')
});

module.exports = { validateRequest, eventSchema };