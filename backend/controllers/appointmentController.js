const Appointment = require("../models/Appointment");


// Book Appointment
exports.bookAppointment = async (req,res)=>{

try{

const {userId,doctorId,doctorName,date,time} = req.body;

const appointment = new Appointment({
userId,
doctorId,
doctorName,
date,
time
});

await appointment.save();

res.json({
message:"Appointment booked successfully"
});

}
catch(error){

res.status(500).json({error:error.message});

}

};



// Get Appointments for User
exports.getUserAppointments = async (req,res)=>{

try{

const {userId} = req.params;

const appointments = await Appointment
.find({userId})
.sort({date:1});

res.json(appointments);

}
catch(error){

res.status(500).json({error:error.message});

}

};

exports.deleteAppointment = async (req,res)=>{

try{

const {id} = req.params;

await Appointment.findByIdAndDelete(id);

res.json({
message:"Appointment cancelled successfully"
});

}
catch(error){

res.status(500).json({error:error.message});

}

};