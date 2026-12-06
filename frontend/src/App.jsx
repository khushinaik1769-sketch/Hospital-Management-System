
import { Routes, Route } from "react-router-dom";

// Public Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Dashboard Pages
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";

// Doctor Pages
import DoctorProfile from "./pages/DoctorProfile";
import DoctorPatients from "./pages/DoctorPatients";
import DoctorPatientDetails from "./pages/DoctorPatientDetails";
import DoctorAppointments from "./pages/DoctorAppointments";
import DoctorPrescriptions from "./pages/DoctorPrescriptions";
import DoctorMessages from "./pages/DoctorMessages";
import DoctorHelp from "./pages/DoctorHelp";
import DoctorMedicalRecords from "./pages/DoctorMedicalRecords";
import DoctorSettings from "./pages/DoctorSettings";
import DoctorNotifications from "./pages/DoctorNotifications";
import DoctorAvailability from "./pages/DoctorAvailability";

// Patient Portal Pages
import PatientDashboard from "./pages/patient-portal/PatientDashboard";
import AppointmentHistory from "./pages/patient-portal/AppointmentHistory";
import PatientBookAppointment from "./pages/patient-portal/BookAppointment";
import MyProfile from "./pages/patient-portal/MyProfile";
import FindDoctor from "./pages/patient-portal/FindDoctor";
import PatientSettings from "./pages/patient-portal/PatientSettings";
import PatientHelp from "./pages/patient-portal/PatientHelp";
import PatientNotifications from "./pages/patient-portal/PatientNotifications";
import PatientProfile from "./pages/patient-portal/PatientProfile";
import MyAppointments from "./pages/patient-portal/MyAppointments";
import MyBills from "./pages/patient-portal/MyBills";
import MyMedicalRecords from "./pages/patient-portal/MyMedicalRecords";
import MyPrescriptions from "./pages/patient-portal/MyPrescriptions";
import PatientDepartments from "./pages/patient-portal/PatientDepartments";

// Patient Management Pages
import PatientList from "./pages/patients/PatientList";
import AddPatient from "./pages/patients/AddPatient";
import EditPatient from "./pages/patients/EditPatient";
import PatientDetails from "./pages/patients/PatientDetails";

// Doctor Management Pages
import DoctorList from "./pages/doctors/DoctorList";
import AddDoctor from "./pages/doctors/AddDoctor";
import EditDoctor from "./pages/doctors/EditDoctor";
import DoctorDetails from "./pages/doctors/DoctorDetails";

// Appointment Management Pages
import AppointmentList from "./pages/appointments/AppointmentList";
import AddAppointment from "./pages/appointments/AddAppointment";
import BookAppointment from "./pages/appointments/BookAppointment";
import EditAppointment from "./pages/appointments/EditAppointment";
import AppointmentDetails from "./pages/appointments/AppointmentDetails";

// Department Pages
import DepartmentList from "./pages/departments/DepartmentList";
import AddDepartment from "./pages/departments/AddDepartment";
import EditDepartment from "./pages/departments/EditDepartment";
import DepartmentDetails from "./pages/departments/DepartmentDetails";

// Admin Pages
import AdminPatients from "./pages/admin/AdminPatients";
import AdminDoctors from "./pages/admin/AdminDoctors";
import AdminAppointments from "./pages/admin/AdminAppointments";
import AdminDepartments from "./pages/admin/AdminDepartments";
import AdminStaff from "./pages/admin/AdminStaff";
import AdminBilling from "./pages/admin/AdminBilling";
import AdminPrescriptions from "./pages/admin/AdminPrescriptions";
import AdminMedicalRecords from "./pages/admin/AdminMedicalRecords";
import AdminReports from "./pages/admin/AdminReports";
import AdminNotifications from "./pages/admin/AdminNotifications";
import AdminSettings from "./pages/admin/AdminSettings";

// Receptionist Pages
import ReceptionistDashboard from "./pages/receptionist/ReceptionistDashboard";
import ReceptionistPatients from "./pages/receptionist/ReceptionistPatients";
import ReceptionistAppointments from "./pages/receptionist/ReceptionistAppointments";
import ReceptionistDoctors from "./pages/receptionist/ReceptionistDoctors";
import ReceptionistBilling from "./pages/receptionist/ReceptionistBilling";
import ReceptionistNotifications from "./pages/receptionist/ReceptionistNotifications";
import ReceptionistProfile from "./pages/receptionist/ReceptionistProfile";
import ReceptionistSettings from "./pages/receptionist/ReceptionistSettings";

// Components
import ProtectedRoute from "./components/ProtectedRoute";
import AppLayout from "./components/AppLayout";

function App() {
  return (
    <Routes>

      {/* ================= PUBLIC ROUTES ================= */}

      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />


      {/* ================= ADMIN ROUTES ================= */}

      <Route
        path="/admin-dashboard"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/patients"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminPatients />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/doctors"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminDoctors />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/appointments"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminAppointments />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/departments"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminDepartments />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/staff"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminStaff />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/billing"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminBilling />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/prescriptions"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminPrescriptions />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/medical-records"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminMedicalRecords />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/reports"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminReports />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/notifications"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminNotifications />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/settings"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminSettings />
          </ProtectedRoute>
        }
      />


      {/* ================= RECEPTIONIST ROUTES ================= */}

      <Route
        path="/receptionist-dashboard"
        element={
          <ProtectedRoute allowedRoles={["receptionist"]}>
            <ReceptionistDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/receptionist/patients"
        element={
          <ProtectedRoute allowedRoles={["receptionist"]}>
            <ReceptionistPatients />
          </ProtectedRoute>
        }
      />

      <Route
        path="/receptionist/appointments"
        element={
          <ProtectedRoute allowedRoles={["receptionist"]}>
            <ReceptionistAppointments />
          </ProtectedRoute>
        }
      />

      <Route
        path="/receptionist/doctors"
        element={
          <ProtectedRoute allowedRoles={["receptionist"]}>
            <ReceptionistDoctors />
          </ProtectedRoute>
        }
      />

      <Route
        path="/receptionist/billing"
        element={
          <ProtectedRoute allowedRoles={["receptionist"]}>
            <ReceptionistBilling />
          </ProtectedRoute>
        }
      />

      <Route
        path="/receptionist/notifications"
        element={
          <ProtectedRoute allowedRoles={["receptionist"]}>
            <ReceptionistNotifications />
          </ProtectedRoute>
        }
      />

      <Route
        path="/receptionist/profile"
        element={
          <ProtectedRoute allowedRoles={["receptionist"]}>
            <ReceptionistProfile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/receptionist/settings"
        element={
          <ProtectedRoute allowedRoles={["receptionist"]}>
            <ReceptionistSettings />
          </ProtectedRoute>
        }
      />


      {/* ================= PATIENT PORTAL ROUTES ================= */}

      <Route
        path="/patient-dashboard"
        element={
          <ProtectedRoute allowedRoles={["patient"]}>
            <PatientDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/patient/profile"
        element={
          <ProtectedRoute allowedRoles={["patient"]}>
            <PatientProfile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/patient/my-profile"
        element={
          <ProtectedRoute allowedRoles={["patient"]}>
            <MyProfile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/patient/find-doctor"
        element={
          <ProtectedRoute allowedRoles={["patient"]}>
            <FindDoctor />
          </ProtectedRoute>
        }
      />

      <Route
        path="/patient/book-appointment"
        element={
          <ProtectedRoute allowedRoles={["patient"]}>
            <PatientBookAppointment />
          </ProtectedRoute>
        }
      />

      <Route
        path="/patient/appointment-history"
        element={
          <ProtectedRoute allowedRoles={["patient"]}>
            <AppointmentHistory />
          </ProtectedRoute>
        }
      />

      <Route
        path="/patient/appointments"
        element={
          <ProtectedRoute allowedRoles={["patient"]}>
            <MyAppointments />
          </ProtectedRoute>
        }
      />

      <Route
        path="/patient/medical-records"
        element={
          <ProtectedRoute allowedRoles={["patient"]}>
            <MyMedicalRecords />
          </ProtectedRoute>
        }
      />

      <Route
        path="/patient/prescriptions"
        element={
          <ProtectedRoute allowedRoles={["patient"]}>
            <MyPrescriptions />
          </ProtectedRoute>
        }
      />

      <Route
        path="/patient/bills"
        element={
          <ProtectedRoute allowedRoles={["patient"]}>
            <MyBills />
          </ProtectedRoute>
        }
      />

      <Route
        path="/patient/departments"
        element={
          <ProtectedRoute allowedRoles={["patient"]}>
            <PatientDepartments />
          </ProtectedRoute>
        }
      />

      <Route
        path="/patient/help"
        element={
          <ProtectedRoute allowedRoles={["patient"]}>
            <PatientHelp />
          </ProtectedRoute>
        }
      />

      <Route
        path="/patient/notifications"
        element={
          <ProtectedRoute allowedRoles={["patient"]}>
            <PatientNotifications />
          </ProtectedRoute>
        }
      />

      <Route
        path="/patient/settings"
        element={
          <ProtectedRoute allowedRoles={["patient"]}>
            <PatientSettings />
          </ProtectedRoute>
        }
      />


      {/* ================= DOCTOR ROUTES ================= */}

      <Route
        path="/doctor-dashboard"
        element={
          <ProtectedRoute allowedRoles={["doctor"]}>
            <DoctorDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/doctor-profile"
        element={
          <ProtectedRoute allowedRoles={["doctor"]}>
            <DoctorProfile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/doctor-appointments"
        element={
          <ProtectedRoute allowedRoles={["doctor"]}>
            <DoctorAppointments />
          </ProtectedRoute>
        }
      />

      <Route
        path="/doctor-patients"
        element={
          <ProtectedRoute allowedRoles={["doctor"]}>
            <DoctorPatients />
          </ProtectedRoute>
        }
      />

      <Route
        path="/doctor-patients/:id"
        element={
          <ProtectedRoute allowedRoles={["doctor"]}>
            <DoctorPatientDetails />
          </ProtectedRoute>
        }
      />

      <Route
        path="/doctor-prescriptions"
        element={
          <ProtectedRoute allowedRoles={["doctor"]}>
            <DoctorPrescriptions />
          </ProtectedRoute>
        }
      />

      <Route
        path="/doctor-medical-records"
        element={
          <ProtectedRoute allowedRoles={["doctor"]}>
            <DoctorMedicalRecords />
          </ProtectedRoute>
        }
      />

      <Route
        path="/doctor-messages"
        element={
          <ProtectedRoute allowedRoles={["doctor"]}>
            <DoctorMessages />
          </ProtectedRoute>
        }
      />

      <Route
        path="/doctor-help"
        element={
          <ProtectedRoute allowedRoles={["doctor"]}>
            <DoctorHelp />
          </ProtectedRoute>
        }
      />

      <Route
        path="/doctor-settings"
        element={
          <ProtectedRoute allowedRoles={["doctor"]}>
            <DoctorSettings />
          </ProtectedRoute>
        }
      />

      <Route
        path="/doctor-notifications"
        element={
          <ProtectedRoute allowedRoles={["doctor"]}>
            <DoctorNotifications />
          </ProtectedRoute>
        }
      />

      <Route
        path="/doctor-availability"
        element={
          <ProtectedRoute allowedRoles={["doctor"]}>
            <DoctorAvailability />
          </ProtectedRoute>
        }
      />


      {/* ================= ADMIN & RECEPTIONIST SHARED ROUTES ================= */}

      <Route
        element={
          <ProtectedRoute allowedRoles={["admin", "receptionist"]}>
            <AppLayout />
          </ProtectedRoute>
        }
      >

        {/* Common Dashboard */}
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* Patient Management */}
        <Route
          path="/patients"
          element={<PatientList />}
        />

        <Route
          path="/patients/add"
          element={<AddPatient />}
        />

        <Route
          path="/patients/edit/:id"
          element={<EditPatient />}
        />

        <Route
          path="/patients/:id"
          element={<PatientDetails />}
        />

        {/* Doctor Management */}
        <Route
          path="/doctors"
          element={<DoctorList />}
        />

        <Route
          path="/doctors/add"
          element={<AddDoctor />}
        />

        <Route
          path="/doctors/edit/:id"
          element={<EditDoctor />}
        />

        <Route
          path="/doctors/:id"
          element={<DoctorDetails />}
        />

        {/* Appointment Management */}
        <Route
          path="/appointments"
          element={<AppointmentList />}
        />

        <Route
          path="/appointments/add"
          element={<AddAppointment />}
        />

        <Route
          path="/appointments/book"
          element={<BookAppointment />}
        />

        <Route
          path="/appointments/edit/:id"
          element={<EditAppointment />}
        />

        <Route
          path="/appointments/:id"
          element={<AppointmentDetails />}
        />

        {/* Department Management */}
        <Route
          path="/departments"
          element={<DepartmentList />}
        />

        <Route
          path="/departments/add"
          element={<AddDepartment />}
        />

        <Route
          path="/departments/edit/:id"
          element={<EditDepartment />}
        />

        <Route
          path="/departments/:id"
          element={<DepartmentDetails />}
        />

      </Route>


      {/* ================= 404 PAGE ================= */}

      <Route
        path="*"
        element={
          <div className="not-found">
            <h1>404</h1>
            <p>Page Not Found</p>
          </div>
        }
      />

    </Routes>
  );
}

export default App;
