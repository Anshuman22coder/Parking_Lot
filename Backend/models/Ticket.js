import mongoose from 'mongoose';
const ticketSchema = new mongoose.Schema({
    vehicleNumber: { type: String, required: true },
    vehicleType: { type: String, enum:["CAR","BIKE"],required: true },
    slotId: { type: mongoose.Schema.Types.ObjectId, ref: 'ParkingSlot' ,required: true},
    entryTime: { type: Date, default: Date.now },
    exitTime: Date,
    amount: Number,
    status:{
        type: String,
        enum: ["ACTIVE", "PAID"],
        default: "ACTIVE"
    },
    
});

ticketSchema.index({vehicleNumber:1,status:1},
    {
        unique:true,
        partialFilterExpression: { status: "ACTIVE" }
    }
); //compound index to prevent duplicate active tickets for same vehicle

// models/Ticket.js

ticketSchema.index(
  { exitTime: 1 },
  { expireAfterSeconds: 86400 } //24*60*60 seconds = 24 hours
); // TTL index to auto-delete tickets 24 hours after exitTime


const Ticket = mongoose.model('Ticket', ticketSchema);
export default Ticket;