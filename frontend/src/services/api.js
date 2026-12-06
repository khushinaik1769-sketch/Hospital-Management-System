
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

// Attach authentication token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("hospital_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Handle API errors
API.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error(
      "API Error:",
      error.response?.data?.message || error.message
    );

    return Promise.reject(error);
  }
);

// AUTHENTICATION
export const registerUser = (userData) =>
  API.post("/auth/register", userData);

export const loginUser = (credentials) =>
  API.post("/auth/login", credentials);

export const getCurrentUser = () =>
  API.get("/auth/me");

// PATIENTS
export const getPatients = (params = {}) =>
  API.get("/patients", { params });

export const getPatient = (id) =>
  API.get(`/patients/${id}`);

export const getPatientById = getPatient;

export const createPatient = (data) =>
  API.post("/patients", data);

export const updatePatient = (id, data) =>
  API.put(`/patients/${id}`, data);

export const deletePatient = (id) =>
  API.delete(`/patients/${id}`);

// DOCTORS
export const getDoctors = (params = {}) =>
  API.get("/doctors", { params });

export const getDoctor = (id) =>
  API.get(`/doctors/${id}`);

export const getDoctorById = getDoctor;

export const createDoctor = (data) =>
  API.post("/doctors", data);

export const updateDoctor = (id, data) =>
  API.put(`/doctors/${id}`, data);

export const deleteDoctor = (id) =>
  API.delete(`/doctors/${id}`);

// APPOINTMENTS
export const getAppointments = (params = {}) =>
  API.get("/appointments", { params });

export const getAppointment = (id) =>
  API.get(`/appointments/${id}`);

export const getAppointmentById = getAppointment;

export const createAppointment = (data) =>
  API.post("/appointments", data);

export const updateAppointment = (id, data) =>
  API.put(`/appointments/${id}`, data);

export const deleteAppointment = (id) =>
  API.delete(`/appointments/${id}`);

// DEPARTMENTS
export const getDepartments = (params = {}) =>
  API.get("/departments", { params });

export const getDepartment = (id) =>
  API.get(`/departments/${id}`);

export const getDepartmentById = getDepartment;

export const createDepartment = (data) =>
  API.post("/departments", data);

export const updateDepartment = (id, data) =>
  API.put(`/departments/${id}`, data);

export const deleteDepartment = (id) =>
  API.delete(`/departments/${id}`);

// DASHBOARD
export const getDashboardStats = () =>
  API.get("/dashboard/stats");

export default API;
