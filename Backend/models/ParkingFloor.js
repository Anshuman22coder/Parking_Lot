import mongoose from 'mongoose';
const parkingFloorSchema=new mongoose.Schema({
  floorNumber: {
    type: Number,
    required: true,
    unique: true
  },

  isActive: {
    type: Boolean,
    default: true
  }
});
export default mongoose.model("ParkingFloor", parkingFloorSchema);