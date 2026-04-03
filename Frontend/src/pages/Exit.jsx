import { useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
const Exit = () => {
  const [ticketId, setTicketId] = useState("");
  const [paymentData, setPaymentData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // STEP 1: Initiate Exit
  const handleInitiate = async () => {
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await axios.post(
        "https://parking-lot-backend-gt1j.onrender.com/api/parking/exit/initiate",
        { ticketId }
      );
      setPaymentData(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to initiate exit");
    } finally {
      setLoading(false);
    }
  };

  // STEP 2: Confirm Payment
  const handleConfirm = async () => {
    setLoading(true);
    setError("");

    try {
      await axios.post(
        "http://localhost:5000/api/parking/exit/confirm",
        { ticketId }
      );
      setSuccess("🚗 Exit successful!");
      setPaymentData(null);
      setTicketId("");
    } catch (err) {
      setError(err.response?.data?.error || "Payment failed");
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
          🚪 Vehicle Exit
        </h2>

        {/* Error */}
        {error && (
          <p className="text-red-200 bg-red-500/20 p-2 rounded text-sm mb-4 text-center">
            {error}
          </p>
        )}

        {/* Success */}
        {success && (
          <p className="text-green-200 bg-green-500/20 p-2 rounded text-sm mb-4 text-center">
            {success}
          </p>
        )}

        {/* STEP 1 */}
        {!paymentData && (
          <div className="space-y-4">

            <input
              type="text"
              placeholder="Enter Ticket ID"
              value={ticketId}
              onChange={(e) => setTicketId(e.target.value)}
              className="w-full p-3 rounded-lg bg-white/30 placeholder-white/70 text-white outline-none focus:ring-2 focus:ring-white"
              autoFocus
            />

            <button
              onClick={handleInitiate}
              disabled={loading || !ticketId}
              className={`w-full p-3 rounded-lg font-semibold transition-all ${
                loading
                  ? "bg-gray-400"
                  : "bg-blue-500 hover:bg-blue-600 hover:scale-105"
              }`}
            >
              {loading ? "Processing..." : "Get Payment Details"}
            </button>

          </div>
        )}

        {/* STEP 2: BILL + PAYMENT */}
        {paymentData && (
          <div className="mt-6 space-y-4 animate-fadeIn">

            {/* BILL CARD */}
            <div className="bg-white text-gray-800 rounded-xl p-5 shadow-lg border-l-4 border-yellow-500">

              <h3 className="font-bold text-lg mb-3 text-yellow-600">
                🧾 Bill Summary
              </h3>

              {/* You can extend this if backend sends more data */}
              <div className="space-y-2 text-sm">

                <div className="flex justify-between">
                  <span>Parking Charge</span>
                  <span>₹{paymentData.amount}</span>
                </div>

                <div className="flex justify-between text-gray-500">
                  <span>GST (included)</span>
                  <span>₹0</span>
                </div>

                <hr />

                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-green-600">
                    ₹{paymentData.amount}
                  </span>
                </div>

              </div>

              <p className="text-xs text-gray-500 mt-2">
                Pay via UPI (simulation)
              </p>
            </div>

            {/* PAYMENT BUTTON */}
            <button
              onClick={handleConfirm}
              disabled={loading}
              className={`w-full p-3 rounded-lg font-semibold transition-all ${
                loading
                  ? "bg-gray-400"
                  : "bg-green-500 hover:bg-green-600 hover:scale-105"
              }`}
            >
              {loading ? "Processing..." : "Confirm Payment"}
            </button>

          </div>
        )}

      </div>
    </div> </>
  );
};

export default Exit;
