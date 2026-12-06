export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1";

export const APP_NAME = "MediCare Hospital Management System";

export const ROLES = {
  ADMIN: "admin",
  DOCTOR: "doctor",
  RECEPTIONIST: "receptionist",
};

export const APPOINTMENT_STATUS = {
  SCHEDULED: "scheduled",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
  PENDING: "pending",
};

export const GENDER_OPTIONS = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
];

export const BLOOD_GROUPS = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
];

export const SPECIALIZATIONS = [
  "Cardiology",
  "Neurology",
  "Orthopedics",
  "Dermatology",
  "Pediatrics",
  "Gynecology",
  "General Medicine",
  "ENT",
  "Ophthalmology",
  "Psychiatry",
  "Dentistry",
  "Radiology",
];

export const MENU_ITEMS = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: "LayoutDashboard",
  },
  {
    name: "Patients",
    path: "/patients",
    icon: "Users",
  },
  {
    name: "Doctors",
    path: "/doctors",
    icon: "Stethoscope",
  },
  {
    name: "Appointments",
    path: "/appointments",
    icon: "CalendarDays",
  },
  {
    name: "Departments",
    path: "/departments",
    icon: "Building2",
  },
];