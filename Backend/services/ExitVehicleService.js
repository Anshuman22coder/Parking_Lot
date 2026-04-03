import ParkingSlot from "../models/ParkingSlot.js";
import Ticket from "../models/Ticket.js";
export const exitVehicleService = async (ticketId) => {
  // 1️⃣ Find active ticket
  const ticket = await Ticket.findOne({
    _id: ticketId,
    status: "ACTIVE"
  });

  if (!ticket) {
    throw new Error("Invalid or already closed ticket");
  }

 

  // 3️⃣ Update ticket
  ticket.exitTime = exitTime;
  ticket.amount = amount;
  ticket.status = "PAID";

  await ticket.save();

  // 4️⃣ Free slot
  await ParkingSlot.findByIdAndUpdate(ticket.slotId, {
    isOccupied: false
  });

  return ticket;
};
