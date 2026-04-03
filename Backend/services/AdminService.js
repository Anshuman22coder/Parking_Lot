// services/AdminService.js

import ParkingFloor from "../models/ParkingFloor.js";
import ParkingSlot from "../models/ParkingSlot.js";
import Ticket from "../models/Ticket.js";

export const setupParkingLot = async (floorsData) => {

  // 🚨 STEP 1: Prevent breaking active system
  const activeTickets = await Ticket.find({ status: "ACTIVE" });

  if (activeTickets.length > 0) {
    throw new Error("Cannot reconfigure while vehicles are parked");
  }

  // 🔥 STEP 2: DELETE OLD CONFIG
  await ParkingSlot.deleteMany({});
  await ParkingFloor.deleteMany({});

  // 🚀 STEP 3: CREATE NEW CONFIG
  for (const floorData of floorsData) {

    const floor = await ParkingFloor.create({
      floorNumber: floorData.floorNumber
    });

    let slotNumber = 1;
    const slotsToInsert = [];

    for (const slotConfig of floorData.slots) {
      const { count, vehicleType } = slotConfig;

      // ✅ validation (extra safety)
      if (count <= 0) {
        throw new Error("Slot count must be at least 1");
      }

      for (let i = 0; i < count; i++) {
        slotsToInsert.push({
          floorId: floor._id,
          slotNumber: slotNumber++,
          vehicleType,
          isOccupied: false
        });
      }
    }

    await ParkingSlot.insertMany(slotsToInsert);
  }
};