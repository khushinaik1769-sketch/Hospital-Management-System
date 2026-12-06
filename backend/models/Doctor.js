
const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
  {
    doctorId: {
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
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
    specialization: {
      type: String,
      required: [true, "Specialization is required"],
      trim: true,
    },
    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      default: null,
    },
    qualification: {
      type: String,
      trim: true,
    },
    experience: {
      type: Number,
      default: 0,
      min: 0,
    },
    consultationFee: {
      type: Number,
      default: 0,
      min: 0,
    },
    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
    },
    status: {
      type: String,
      enum: ["Available", "Unavailable", "On Leave"],
      default: "Available",
    },
    address: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

doctorSchema.pre("validate", async function () {
  if (this.doctorId) return;

  let doctorId;
  let exists = true;

  while (exists) {
    doctorId =
      "DOC-" +
      Date.now().toString().slice(-8) +
      Math.floor(Math.random() * 1000).toString().padStart(3, "0");

    exists = await this.constructor.exists({ doctorId });
  }

  this.doctorId = doctorId;
});

module.exports =
  mongoose.models.Doctor ||
  mongoose.model("Doctor", doctorSchema);
