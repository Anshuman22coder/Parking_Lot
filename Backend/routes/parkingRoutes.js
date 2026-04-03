import express from "express";
import {
  enterVehicle,
  exitVehicle,
  getSlots,
  getActiveTickets,
  initiateExit,
  confirmPayment
} from "../controllers/parkingController.js";

const router = express.Router();

// ===============================
// Vehicle enters parking lot
// ===============================
router.post("/enter", enterVehicle);

// ===============================
// Vehicle exits parking lot
// ===============================
router.post("/exit", exitVehicle);
router.post("/exit/initiate", initiateExit);
router.post("/exit/confirm", confirmPayment);
// ===============================
// Get all parking slots
// ===============================
router.get("/slots", getSlots);

// ===============================
// Get active tickets
// ===============================
router.get("/tickets/active", getActiveTickets);

export default router;
