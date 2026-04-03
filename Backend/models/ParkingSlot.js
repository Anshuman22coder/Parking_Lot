import mongoose from 'mongoose';
const parkingSlotSchema=new mongoose.Schema({
  floorId:{type: mongoose.Schema.Types.ObjectId, ref: 'ParkingFloor', required: true},
  slotNumber:Number,

  vehicleType:{
    type:String,
    enum:["CAR","BIKE"],
  },
  isOccupied:{
    type:Boolean,
    default:false,
    index:true
  }
})
const ParkingSlot=mongoose.model("ParkingSlot",parkingSlotSchema);
export default ParkingSlot;