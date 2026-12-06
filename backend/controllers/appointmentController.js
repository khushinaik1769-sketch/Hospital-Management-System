
const mongoose = require("mongoose");
const Appointment = require("../models/Appointment");

// ==========================================
// GET ALL APPOINTMENTS
// GET /api/v1/appointments
// ==========================================
const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("patient")
      .populate("doctor")
      .populate("department")
      .sort({ appointmentDate: -1 });

    res.status(200).json({
      success: true,
      count: appointments.length,
      data: appointments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// GET APPOINTMENT BY ID
// GET /api/v1/appointments/:id
// ==========================================
const getAppointmentById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid appointment ID",
      });
    }

    const appointment = await Appointment.findById(id)
      .populate("patient")
      .populate("doctor")
      .populate("department");

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    res.status(200).json({
      success: true,
      data: appointment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// CREATE APPOINTMENT
// POST /api/v1/appointments
// ==========================================
const createAppointment = async (req, res) => {
  try {
    const {
      patient,
      doctor,
      department,
      appointmentDate,
      appointmentTime,
      reason,
      notes,
    } = req.body;

    if (
      !patient ||
      !doctor ||
      !appointmentDate ||
      !appointmentTime
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Patient, doctor, appointment date and time are required",
      });
    }

    if (
      !mongoose.Types.ObjectId.isValid(patient) ||
      !mongoose.Types.ObjectId.isValid(doctor) ||
      (department && !mongoose.Types.ObjectId.isValid(department))
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid patient, doctor or department ID",
      });
    }

    const appointment = await Appointment.create({
      patient,
      doctor,
      department: department || null,
      appointmentDate,
      appointmentTime,
      reason: reason || "",
      notes: notes || "",
    });

    const populatedAppointment = await Appointment.findById(
      appointment._id
    )
      .populate("patient")
      .populate("doctor")
      .populate("department");

    res.status(201).json({
      success: true,
      message: "Appointment created successfully",
      data: populatedAppointment,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// UPDATE APPOINTMENT
// PUT /api/v1/appointments/:id
// ==========================================
const updateAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid appointment ID",
      });
    }

    const allowedFields = [
      "patient",
      "doctor",
      "department",
      "appointmentDate",
      "appointmentTime",
      "reason",
      "notes",
      "status",
    ];

    const updateData = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    }

    if (updateData.patient &&
        !mongoose.Types.ObjectId.isValid(updateData.patient)) {
      return res.status(400).json({
        success: false,
        message: "Invalid patient ID",
      });
    }

    if (updateData.doctor &&
        !mongoose.Types.ObjectId.isValid(updateData.doctor)) {
      return res.status(400).json({
        success: false,
        message: "Invalid doctor ID",
      });
    }

    if (updateData.department &&
        !mongoose.Types.ObjectId.isValid(updateData.department)) {
      return res.status(400).json({
        success: false,
        message: "Invalid department ID",
      });
    }

    const appointment = await Appointment.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    )
      .populate("patient")
      .populate("doctor")
      .populate("department");

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Appointment updated successfully",
      data: appointment,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// DELETE APPOINTMENT
// DELETE /api/v1/appointments/:id
// ==========================================
const deleteAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid appointment ID",
      });
    }

    const appointment = await Appointment.findByIdAndDelete(id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Appointment deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// EXPORT ALL CONTROLLERS
// ==========================================
module.exports = {
  getAppointments,
  getAppointmentById,
  createAppointment,
  updateAppointment,
  deleteAppointment,
};
