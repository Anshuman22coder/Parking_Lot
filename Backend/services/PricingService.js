// only calculation
import Ticket from "../models/Ticket.js";
import ParkingSlot from "../models/ParkingSlot.js";
export const calculateFare = async (ticketId) => {
  const ticket = await Ticket.findById(ticketId);

  const hours = Math.ceil((Date.now() - ticket.entryTime) / 3600000);
  const rate = ticket.vehicleType === "CAR" ? 20 : 10;

  return hours * rate;
};