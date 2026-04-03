// routes/adminRoutes.js

import express from "express";
import { setupParking } from "../controllers/adminController.js";
import { authenticate } from "../middleware/auth.js";
import { authorize } from "../middleware/authorize.js";
const router = express.Router();

router.post("/setup",authenticate, authorize("ADMIN"), setupParking);

export default router;