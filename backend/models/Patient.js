
const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema(
  {
    // Connect Patient with User Account
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      unique: true,
      sparse: true,
    },

    patientId: {
      type: String,
      unique: true,
      trim: true,
    },

    firstName: {
      type: String,
      required: [true, "First name is required"],
      trim: true,
    },

    lastName: {
      type: String,
      required: [true, "Last name is required"],
      trim: true,
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
      sparse: true,
      unique: true,
    },

    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },

    dateOfBirth: {
      type: Date,
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
    },

    bloodGroup: {
      type: String,
      enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
    },

    address: {
      type: String,
      trim: true,
    },

    city: {
      type: String,
      trim: true,
    },

    emergencyContact: {
      type: String,
      trim: true,
    },

    medicalHistory: {
      type: String,
      trim: true,
    },

    allergies: {
      type: String,
      trim: true,
    },

    assignedDoctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      default: null,
    },

    status: {
      type: String,
      enum: ["Active", "Inactive", "Discharged"],
      default: "Active",
    },
  },
  {
    timestamps: true,
  }
);

// Generate patient ID automatically
patientSchema.pre("validate", async function () {
  if (this.patientId) return;

  let patientId;
  let exists = true;

  while (exists) {
    patientId =
      "PAT-" + Date.now().toString().slice(-8) +
      Math.floor(Math.random() * 1000).toString().padStart(3, "0");

    exists = await this.constructor.exists({ patientId });
  }

  this.patientId = patientId;
});

module.exports =
  mongoose.models.Patient ||
  mongoose.model("Patient", patientSchema);
