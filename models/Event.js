const mongoose = require('mongoose');
const eventSchema = new mongoose.Schema({
    title:{
        type: String,
        required:true
    },
    description:{
        type:String},
    date:{
        type:Date},
    capacity:{
        type:Number,
        require:true
    },
    availableSeats:{
        type:Number,
        require:true
    },

        status:{ 
            type: String,
             enum: ['Draft', 'Pending', 'Published', 'Closed'],
             default: 'Draft'},

        organizer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', 
    required: true
}

            });

module.exports = mongoose.model('Event', eventSchema);




