const Event = require('../models/Event');
exports.getAllEvents =async (req,res)=>{
    try{
        const events=await Event.find();
        res.status(200).json(events);
    }catch(error){
        res.status(500).json({error:error.message});
    }
};
exports.createEvent = async (req,res)=>{
    try{
        const{title,capacity}=req.body;
      const newEvent = new Event({
    ...req.body,
    availableSeats: req.body.capacity,
    organizer: req.user.id 
});
        await newEvent.save();
        res.status(201).json({message:"Event created successfully",event:newEvent});
    }catch(error){
        res.status(500).json({error:error.message});
    }
};
exports.deleteEvent= async (req,res) => {
    try{
       await Event.findByIdAndDelete(req.params.id);
        res.status(200).json({message:"Event deleted"});
    }catch (error){
        res.status(500).json({error:error.message});
    }
};