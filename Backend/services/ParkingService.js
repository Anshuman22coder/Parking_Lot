// services/ParkingService.js

import ParkingSlot from "../models/ParkingSlot.js";
import Ticket from "../models/Ticket.js";

export const parkVehicle = async (vehicleType, vehicleNumber) => {
  
  // 1️⃣ Find free slot (ATOMIC)
     // 🚨 Prevent duplicate entry
  /*const existing = await Ticket.findOne({
    vehicleNumber,
    status: "ACTIVE"
  });

  if (existing) {
    throw new Error("Vehicle already parked");
  }*/ // This check is now handled by a unique partial index on the Ticket collection, ensuring atomicity and concurrency safety without needing an explicit pre-check in the code.
  
  let ticket;
  let slot;
  try{
  slot = await ParkingSlot.findOneAndUpdate(
    { vehicleType, isOccupied: false },  //condition
    { isOccupied: true },                //update, ie, mark slot as occupied
    { new: true }                       //return updated document, this three parameters ensure atomicity and concurrency safety
  );

  if (!slot) {
    throw new Error("No slots available");
  }

  // 2️⃣ Create ticket
  ticket = await Ticket.create({
    vehicleNumber,
    vehicleType,
    slotId: slot._id,
    entryTime: new Date(),
    status: "ACTIVE"
  });
  }
  catch(err){
    //rollback slot if ticket creation fails (e.g., due to duplicate vehicle number)
     if(slot){
      await ParkingSlot.findByIdAndUpdate(slot._id,{
        isOccupied: false
      })
     }
    if(err.code === 11000){ //duplicate key error from MongoDB unique index
      throw new Error("Vehicle already parked");
    }
    throw err; //rethrow other errors
  }
  return (await ticket.populate("slotId", "slotNumber floorId")).populate("slotId.floorId", "floorNumber"); // Populate slot and floor details
};

  