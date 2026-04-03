import { useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
const Entry = () => {
  const [formData, setFormData] = useState({
    vehicleNumber: "",
    vehicleType: "CAR",
  });

  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTicket(null);

    try {
      const res = await axios.post(
        "https://parking-lot-backend-gt1j.onrender.com/api/parking/enter",
        formData
      );
      setTicket(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to enter parking");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <Navbar />
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-4">

      {/* GLASS CARD */}
      <div className="backdrop-blur-lg bg-white/20 border border-white/30 p-8 rounded-2xl shadow-2xl w-full max-w-md text-white">

        <h2 className="text-3xl font-bold mb-6 text-center">
          🚗 Vehicle Entry
        </h2>

        {error && (
          <p className="text-red-200 bg-red-500/20 p-2 rounded text-sm mb-4 text-center">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Vehicle Number */}
          <input
            type="text"
            name="vehicleNumber"
            placeholder="Enter Vehicle Number (e.g. WB12AB1234)"
            value={formData.vehicleNumber}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-lg bg-white/30 placeholder-white/70 text-white outline-none focus:ring-2 focus:ring-white"
          />

          {/* Vehicle Type */}
          <select
            name="vehicleType"
            value={formData.vehicleType}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-white/30 text-white outline-none focus:ring-2 focus:ring-white"
          >
            <option value="CAR" className="text-black">Car 🚗</option>
            <option value="BIKE" className="text-black">Bike 🏍️</option>
          </select>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full p-3 rounded-lg font-semibold transition-all duration-300 ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-500 hover:bg-green-600 hover:scale-105"
            }`}
          >
            {loading ? "Processing..." : "Enter Parking"}
          </button>

        </form>

        {/* TICKET CARD */}
        {ticket && (
          <div className="mt-6 p-5 rounded-xl bg-white text-gray-800 shadow-lg border-l-4 border-green-500 animate-fadeIn">

            <h3 className="font-bold text-lg mb-3 text-green-600">
              🎟 Parking Ticket
            </h3>

            <div className="space-y-1 text-sm">
              <p><strong>ID:</strong> {ticket._id}</p>
              <p><strong>Slot:</strong> {ticket.slotId?.slotNumber}</p>
              <p><strong>Floor:</strong> {ticket.slotId?.floorId?.floorNumber}</p>
              <p>
                <strong>Time:</strong>{" "}
                {new Date(ticket.entryTime).toLocaleString()}
              </p>
            </div>

            <div className="mt-3 text-xs text-gray-500">
              Keep this ticket for exit verification
            </div>
          </div>
        )}

      </div>
    </div> </>
  );
};

export default Entry;
