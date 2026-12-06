
const express = require("express");
const router = express.Router();

// ==========================================
// IMPORT CONTROLLERS
// ==========================================
const {
  registerUser,
  loginUser,
  getCurrentUser,
} = require("../controllers/authController");

// ==========================================
// IMPORT MIDDLEWARE
// ==========================================
const { protect } = require("../middleware/authMiddleware");

// ==========================================
// AUTHENTICATION ROUTES
// ==========================================

// REGISTER USER
// POST /api/v1/auth/register
router.post("/register", registerUser);

// LOGIN USER
// POST /api/v1/auth/login
router.post("/login", loginUser);

// GET CURRENT LOGGED-IN USER
// GET /api/v1/auth/me
router.get("/me", protect, getCurrentUser);

// ==========================================
// EXPORT ROUTER
// ==========================================
module.exports = router;
