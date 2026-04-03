import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";
const Login = () => {
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // redirect if already logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    const user=JSON.parse(localStorage.getItem("user"));
    if (token && user) 
      {if(user.role ==="ADMIN"){
        navigate("/admin");}
        else{navigate("/entry");}}
      
  }, []);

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

    try {
      let res;
      await new Promise((resolve) => setTimeout(resolve, 1000));  //delay simulation,,loading...
      if (isRegister) {
        // 🟢 Register Admin
         // simulate delay
        res = await axios.post("https://parking-lot-backend-gt1j.onrender.com/api/auth/register-admin", formData);
      } else {
        // 🔑 Login
        res = await axios.post("https://parking-lot-backend-gt1j.onrender.com/api/auth/login", formData);
      }

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      if(res.data.user.role === "ADMIN"){
      navigate("/admin");}
      else{
        navigate("/entry");
      }
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
     <>
        <Navbar />
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        
        <h2 className="text-2xl font-bold mb-6 text-center">
          {isRegister ? "Register Admin" : "Admin Login"}
        </h2>

        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded-lg"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded-lg"
          />

          <button
            type="submit"
            disabled={loading}
            className={`w-full p-3 rounded-lg text-white ${
              loading ? "bg-gray-400" : "bg-blue-500"
            }`}
          >
            {loading
              ? "Processing..."
              : isRegister
              ? "Register Admin"
              : "Login"}
          </button>
        </form>

        {/* Toggle */}
        <p className="text-center mt-4 text-sm">
          {isRegister ? "Already have admin?" : "First time setup?"}
          <button
            onClick={() => setIsRegister(!isRegister)}
            className="text-blue-500 ml-1"
          >
            {isRegister ? "Login" : "Register"}
          </button>
        </p>
      </div>
    </div></>
  );
};

export default Login;
