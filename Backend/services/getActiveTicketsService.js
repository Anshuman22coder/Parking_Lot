import ParkingSlot from "../models/ParkingSlot.js";
import Ticket from "../models/Ticket.js";
export const getActiveTicketsService = async () => {
  return await Ticket.find({ status: "ACTIVE" })
    .populate({
      path: "slotId",
      select: "slotNumber floorId",
      populate: {
        path: "floorId",
        select: "floorNumber"
      }
    });
};