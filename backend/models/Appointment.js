
const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
  {
    appointmentId: {
      type: String,
      unique: true,
      trim: true,
    },

    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: [true, "Patient is required"],
    },

    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      required: [true, "Doctor is required"],
    },

    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      default: null,
    },

    appointmentDate: {
      type: Date,
      required: [true, "Appointment date is required"],
    },

    appointmentTime: {
      type: String,
      required: [true, "Appointment time is required"],
    },

    reason: {
      type: String,
      trim: true,
      default: "",
    },

    notes: {
      type: String,
      trim: true,
      default: "",
    },

    status: {
      type: String,
      enum: ["Scheduled", "Confirmed", "Completed", "Cancelled"],
      default: "Scheduled",
    },
  },
  { timestamps: true }
);

appointmentSchema.pre("validate", async function () {
  if (this.appointmentId) return;

  let appointmentId;
  let exists = true;

  while (exists) {
    appointmentId =
      "APT-" +
      Date.now().toString().slice(-8) +
      Math.floor(Math.random() * 1000).toString().padStart(3, "0");

    exists = await this.constructor.exists({ appointmentId });
  }

  this.appointmentId = appointmentId;
});

module.exports =
  mongoose.models.Appointment ||
  mongoose.model("Appointment", appointmentSchema);
