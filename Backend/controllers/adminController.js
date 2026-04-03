// controllers/adminController.js

import { setupParkingLot } from "../services/AdminService.js";

export const setupParking = async (req, res) => {
  
  try { const { floors } = req.body;
    for (const floor of floors) {
    for (const slot of floor.slots) {
      if (slot.count <= 0) {
        return res.status(400).json({
          error: "Each slot type must have at least 1 slot"
        });
      }
    }
  }
   

    await setupParkingLot(floors);

    res.status(201).json({ message: "Parking lot configured successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};