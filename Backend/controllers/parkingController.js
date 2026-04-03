import { parkVehicle } from "../services/ParkingService.js";
import { exitVehicleService } from "../services/ExitVehicleService.js";
import { getAllSlots } from "../services/getAllSlotsService.js";
import { getActiveTicketsService } from "../services/getActiveTicketsService.js";
import { calculateFare} from "../services/PricingService.js";
import * as PaymentService from "../services/PaymentService.js";
import Ticket from "../models/Ticket.js";
import ParkingSlot from "../models/ParkingSlot.js";
// 🟢 ENTRY
export const enterVehicle = async (req, res) => {
  try {
    const { vehicleType, vehicleNumber } = req.body;
    const vehicleNumberUpper = vehicleNumber.trim().toUpperCase(); // Normalize to uppercase
    const ticket = await parkVehicle(
      vehicleType,
      vehicleNumberUpper
    );

    res.status(201).json(ticket);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🔴 EXIT
export const exitVehicle = async (req, res) => {
 try {
  const { ticketId } = req.body;

    const result = await exitVehicleService(ticketId);

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
//step 1
export const initiateExit = async (req, res) => {
  try{const { ticketId,VehicleNumber } = req.body;
  const ticket = await Ticket.findById(ticketId);
  if(ticket.status !== "ACTIVE"){
    return res.status(400).json({ error: "Invalid ticket status,already paid" });
  }
  //if active calculate fare and create payment...
  const amount = await calculateFare(ticketId);

  const payment = await PaymentService.createUPIPayment(ticketId, amount);

  res.json({
    message: "Complete payment",
    amount,
    payment
  });}
  catch(err){
    res.status(500).json({ error: err.message });
  }
  
};
//step 2
export const confirmPayment = async (req, res) => {
  const { ticketId } = req.body;

  // assume payment success (for now)

  const ticket = await Ticket.findById(ticketId);
  if(ticket.status !== "ACTIVE"){
    return res.status(400).json({ error: "Invalid ticket status,already paid" });
  }
  //if active mark paid and free slot
  ticket.status = "PAID";
  ticket.exitTime = new Date();

  await ticket.save();

  await ParkingSlot.findByIdAndUpdate(ticket.slotId, {
    isOccupied: false
  });

  res.json({ message: "Exit successful" });
};

// 🟢 GET SLOTS
export const getSlots = async (req, res) => {
  try {
    const slots = await getAllSlots();
    res.json(slots);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🟢 ACTIVE TICKETS
export const getActiveTickets = async (req, res) => {
  try {
    const tickets = await getActiveTicketsService();
    res.json(tickets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};