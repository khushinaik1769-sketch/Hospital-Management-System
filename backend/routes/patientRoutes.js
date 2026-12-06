
const express = require("express");
const router = express.Router();

const {
  getPatients,
  getPatientById,
  createPatient,
  updatePatient,
  deletePatient,
  getMyPatientProfile,
} = require("../controllers/patientController");

const { protect } = require("../middleware/authMiddleware");

// IMPORTANT: /me route must be BEFORE /:id
router.get("/me", protect, getMyPatientProfile);

// Get all patients
router.get("/", getPatients);

// Get patient by ID
router.get("/:id", getPatientById);

// Create patient
router.post("/", createPatient);

// Update patient
router.put("/:id", updatePatient);

// Delete patient
router.delete("/:id", deletePatient);

module.exports = router;
