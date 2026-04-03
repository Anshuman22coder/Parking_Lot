import User from "../models/User.js";
import { generateToken } from "../utils/jwt.js";

// 🔥 Bootstrap Admin (IMPORTANT)
/*export const registerAdmin = async (req, res) => {
  const { username, password } = req.body;

  const adminExists = await User.findOne({ role: "ADMIN" });

  if (adminExists) {
    return res.status(403).json({
      error: "Admin already exists"
    });
  }

  const admin = await User.create({
    username,
    password,
    role: "ADMIN"
  });

  const token = generateToken(admin);

  res.json({ message: "Admin created", token,user:{role:admin.role} },
    
      
    
  );
};*/



import bcrypt from "bcrypt";

export const registerAdmin = async (req, res) => {
  const { username, password } = req.body;

  // check duplicate username
  const existingUser = await User.findOne({ username });
  if (existingUser) {
    return res.status(400).json({
      error: "Username already taken",
    });
  }

  // 🔐 HASH PASSWORD
  const hashedPassword = await bcrypt.hash(password, 10);

  const admin = await User.create({
    username,
    password: hashedPassword, // ✅ store hash
    role: "ADMIN",
  });

  const token = generateToken(admin);

  res.json({
    message: "Admin created",
    token,
    user: { role: admin.role },
  });
};

// 🔑 Login
/*export const login = async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username, password });

  if (!user) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const token = generateToken(user);

  res.json({ token ,user:{role:user.role}});
};*/


export const login = async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username });

  if (!user) {
    return res.status(401).json({
      error: "Invalid credentials",
    });
  }

  // 🔐 COMPARE PASSWORD
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(401).json({
      error: "Invalid credentials",
    });
  }

  const token = generateToken(user);

  res.json({
    token,
    user: { role: user.role },
  });
};