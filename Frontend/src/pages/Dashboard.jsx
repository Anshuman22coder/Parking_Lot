import { useEffect, useState } from "react";
import API from "../api/api"; // ✅ centralized API
import Navbar from "./Navbar";
const Dashboard = () => {
  const [slots, setSlots] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  // ADMIN STATE
  const [floors, setFloors] = useState([
    {
      floorNumber: 1,
      slots: [
        { count: 0, vehicleType: "CAR" },
        { count: 0, vehicleType: "BIKE" },
      ],
    },
  ]);

  const [adminLoading, setAdminLoading] = useState(false);
  const [adminMsg, setAdminMsg] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  // 🔴 LOGOUT
  const handleLogout = () => {
  const confirm = window.confirm("Are you sure you want to logout?");
  if (!confirm) return;


    localStorage.clear();
    window.location.href = "/";
  };

  // 🔄 Fetch slots
  const fetchSlots = async () => {
    try {
      const res = await API.get("/parking/slots");
      setSlots(res.data);
    } catch (err) {
      console.error("Error fetching slots", err);
    } finally {
      setLoading(false);
    }
  };

  // 🔄 Fetch tickets
  const fetchTickets = async () => {
    try {
      const res = await API.get("/parking/tickets/active");
      setTickets(res.data);
    } catch (err) {
      console.error("Error fetching tickets", err);
    }
  };

  useEffect(() => {
    fetchSlots();
    fetchTickets();

    const interval = setInterval(() => {
      fetchSlots();
      fetchTickets();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // 🔥 Group slots by floor
  const groupByFloor = (slots) => {
    return slots.reduce((acc, slot) => {
      const floor = slot.floorId?.floorNumber || "Unknown";
      if (!acc[floor]) acc[floor] = [];
      acc[floor].push(slot);
      return acc;
    }, {});
  };

  // 🔥 Map slotId → vehicleNumber
  const ticketMap = {};
  tickets.forEach((ticket) => {
    if (ticket.slotId?._id) {
      ticketMap[ticket.slotId._id] = ticket.vehicleNumber;
    }
  });

  // ================= ADMIN =================

  const handleFloorChange = (index, field, value) => {
    const updated = [...floors];
    updated[index][field] = value;
    setFloors(updated);
  };

  const handleSlotChange = (floorIndex, slotIndex, field, value) => {
    const updated = [...floors];
    updated[floorIndex].slots[slotIndex][field] = value;
    setFloors(updated);
  };

  const addFloor = () => {
    setFloors([
      ...floors,
      {
        floorNumber: floors.length + 1,
        slots: [
          { count: 0, vehicleType: "CAR" },
          { count: 0, vehicleType: "BIKE" },
        ],
      },
    ]);
  };

  const handleSetup = async () => {
    setAdminLoading(true);
    setAdminMsg("");

    for (const floor of floors) {
      for (const slot of floor.slots) {
        if (slot.count <= 0) {
          setAdminMsg("❌ Each slot type must have at least 1 count");
          setAdminLoading(false);
          return;
        }
      }
    }

    try {
      await API.post("/admin/setup", { floors });
      setAdminMsg("✅ Parking configured successfully!");
      fetchSlots();
    } catch (err) {
      setAdminMsg(err.response?.data?.error || "❌ Setup failed");
    } finally {
      setAdminLoading(false);
    }
  };

  // ================= UI =================

  if (loading) {
    return <p className="text-center mt-10">Loading dashboard...</p>;
  }

  return (
    <>
    <Navbar />
    <div className="p-6 bg-gray-100 min-h-screen">

      {/* 🔴 TOP BAR */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Parking Dashboard</h1>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
        >
          Logout
        </button>
      </div>

      {/* ================= ADMIN PANEL ================= */}
      {user?.role === "ADMIN" && (
        <div className="mb-10 p-6 bg-white rounded-xl shadow-lg">
          <h2 className="text-xl font-bold mb-4">Admin Setup</h2>

          {floors.map((floor, i) => (
            <div key={i} className="mb-4 border p-4 rounded-lg">
              <label className="block text-sm font-medium mb-1">
                Floor No
              </label>

              <input
                type="number"
                value={floor.floorNumber}
                min="1"
                onChange={(e) =>
                  handleFloorChange(i, "floorNumber", Number(e.target.value))
                }
                className="border p-2 mb-2 w-full rounded"
              />

              {floor.slots.map((slot, j) => (
                <div key={j} className="flex gap-2 mb-2">
                  <select
                    value={slot.vehicleType}
                    onChange={(e) =>
                      handleSlotChange(i, j, "vehicleType", e.target.value)
                    }
                    className="border p-2 rounded"
                  >
                    <option value="CAR">CAR</option>
                    <option value="BIKE">BIKE</option>
                  </select>

                  <input
                    type="number"
                    min="1"
                    value={slot.count}
                    onChange={(e) =>
                      handleSlotChange(i, j, "count", Number(e.target.value))
                    }
                    className="border p-2 rounded"
                  />
                </div>
              ))}
            </div>
          ))}

          <div className="flex gap-3">
            <button
              onClick={addFloor}
              className="bg-gray-500 text-white px-4 py-2 rounded"
            >
              Add Floor
            </button>

            <button
              onClick={handleSetup}
              disabled={adminLoading}
              className={`px-4 py-2 rounded text-white ${
                adminLoading ? "bg-gray-400" : "bg-blue-500"
              }`}
            >
              {adminLoading ? "Setting..." : "Setup Parking"}
            </button>
          </div>

          {adminMsg && <p className="mt-3 text-sm">{adminMsg}</p>}
        </div>
      )}

      {/* ================= DASHBOARD ================= */}
      {Object.entries(groupByFloor(slots)).map(([floor, floorSlots]) => (
        <div key={floor} className="mb-8">
          <h2 className="text-xl font-semibold mb-3">
            Floor {floor}
          </h2>

          <div className="grid grid-cols-3 gap-4">
            {floorSlots.map((slot) => {
              const vehicleNumber = ticketMap[slot._id];

              return (
                <div
                  key={slot._id}
                  className={`p-4 rounded-xl shadow-md text-center text-white ${
                    slot.isOccupied ? "bg-red-500" : "bg-green-500"
                  }`}
                >
                  <p className="font-bold text-lg">
                    Slot {slot.slotNumber}
                  </p>

                  <p className="text-sm">{slot.vehicleType}</p>

                  {slot.isOccupied && (
                    <p className="text-xs mt-1 font-semibold">
                      🚗 {vehicleNumber || "Loading..."}
                    </p>
                  )}

                  <p className="text-xs mt-1">
                    {slot.isOccupied ? "Occupied" : "Free"}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div></>
  );
};

export default Dashboard;