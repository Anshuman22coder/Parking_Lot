import Ticket from "../models/Ticket.js";
import ParkingSlot from "../models/ParkingSlot.js";
export const createUPIPayment = async (ticketId, amount) => {
  const ticket = await Ticket.findOne({
    status: "ACTIVE",
    _id: ticketId
  })
  .populate({
    path: "slotId",
    select: "slotNumber floorId",
    populate: {
      path: "floorId",
      select: "floorNumber"
    }
  });
  return {
    ticket_details:ticket, // Populate slot and floor details
    paymentId: "PAY_" + Date.now(),
    upiLink: `upi://pay?pa=test@upi&am=${amount}&tn=Parking-${ticketId}`
  };
};