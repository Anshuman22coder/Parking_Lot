import ParkingSlot from "../models/ParkingSlot.js";
import Ticket from "../models/Ticket.js";
export const getAllSlots = async () => {
  return await ParkingSlot.find().populate("floorId");
};