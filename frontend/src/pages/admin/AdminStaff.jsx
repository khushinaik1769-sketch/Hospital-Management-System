
import React, { useMemo, useState } from "react";
import {
  Users, Search, Plus, Eye, Trash2, X, RefreshCw, UserRound
} from "lucide-react";
import "./AdminPages.css";

const initialStaff = [
  {
    id: 1,
    staffId: "STF-1001",
    name: "Rahul Sharma",
    email: "rahul@hospital.com",
    phone: "9876543210",
    role: "Doctor",
    department: "Cardiology",
    status: "Active",
  },
  {
    id: 2,
    staffId: "STF-1002",
    name: "Priya Patil",
    email: "priya@hospital.com",
    phone: "9876543211",
    role: "Nurse",
    department: "Emergency",
    status: "Active",
  },
  {
    id: 3,
    staffId: "STF-1003",
    name: "Amit Deshmukh",
    email: "amit@hospital.com",
    phone: "9876543212",
    role: "Receptionist",
    department: "Administration",
    status: "Active",
  },
  {
    id: 4,
    staffId: "STF-1004",
    name: "Sneha Kulkarni",
    email: "sneha@hospital.com",
    phone: "9876543213",
    role: "Doctor",
    department: "Neurology",
    status: "Inactive",
  },
];

function AdminStaff() {
  const [staff, setStaff] = useState(initialStaff);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const emptyForm = {
    name: "",
    email: "",
    phone: "",
    role: "Doctor",
    department: "",
  };

  const [form, setForm] = useState(emptyForm);

  const filteredStaff = useMemo(() => {
    return staff.filter((person) => {
      const query = search.toLowerCase();

      const matchesSearch =
        person.name.toLowerCase().includes(query) ||
        person.staffId.toLowerCase().includes(query) ||
        person.email.toLowerCase().includes(query);

      const matchesRole =
        roleFilter === "All" || person.role === roleFilter;

      const matchesStatus =
        statusFilter === "All" || person.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [staff, search, roleFilter, statusFilter]);

  const activeCount = staff.filter(
    (person) => person.status === "Active"
  ).length;

  const addStaff = (event) => {
    event.preventDefault();

    const newStaff = {
      ...form,
      id: Date.now(),
      staffId: `STF-${Date.now().toString().slice(-6)}`,
      status: "Active",
    };

    setStaff((previous) => [newStaff, ...previous]);
    setForm(emptyForm);
    setShowForm(false);
  };

  const deleteStaff = (id) => {
    if (!window.confirm("Are you sure you want to delete this staff member?")) {
      return;
    }

    setStaff((previous) => previous.filter((person) => person.id !== id));

    if (selected?.id === id) {
      setSelected(null);
    }
  };

  const toggleStatus = (id) => {
    setStaff((previous) =>
      previous.map((person) =>
        person.id === id
          ? {
              ...person,
              status: person.status === "Active" ? "Inactive" : "Active",
            }
          : person
      )
    );
  };

  const resetFilters = () => {
    setSearch("");
    setRoleFilter("All");
    setStatusFilter("All");
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <span className="admin-eyebrow">ADMIN MANAGEMENT</span>
          <h1>Staff Management</h1>
          <p>Manage doctors and hospital employees.</p>
        </div>

        <button
          className="admin-primary-btn"
          onClick={() => setShowForm(!showForm)}
        >
          <Plus size={17} /> Add Staff
        </button>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <Users className="blue-icon" size={25} />
          <div>
            <p>Total Staff</p>
            <h2>{staff.length}</h2>
          </div>
        </div>

        <div className="admin-stat-card">
          <UserRound className="green-icon" size={25} />
          <div>
            <p>Active Staff</p>
            <h2>{activeCount}</h2>
          </div>
        </div>

        <div className="admin-stat-card">
          <Users className="orange-icon" size={25} />
          <div>
            <p>Inactive Staff</p>
            <h2>{staff.length - activeCount}</h2>
          </div>
        </div>
      </div>

      {showForm && (
        <form className="admin-form-card" onSubmit={addStaff}>
          <div className="admin-section-heading">
            <h2>Add New Staff Member</h2>
            <button type="button" onClick={() => setShowForm(false)}>
              <X size={19} />
            </button>
          </div>

          <div className="admin-form-grid">
            <label>
              Full Name
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Enter full name"
              />
            </label>

            <label>
              Email
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Enter email"
              />
            </label>

            <label>
              Phone
              <input
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="Enter phone number"
              />
            </label>

            <label>
              Role
              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              >
                <option>Doctor</option>
                <option>Nurse</option>
                <option>Receptionist</option>
                <option>Pharmacist</option>
                <option>Lab Technician</option>
                <option>Other</option>
              </select>
            </label>

            <label>
              Department
              <input
                required
                value={form.department}
                onChange={(e) =>
                  setForm({ ...form, department: e.target.value })
                }
                placeholder="Enter department"
              />
            </label>
          </div>

          <button type="submit" className="admin-primary-btn">
            Save Staff Member
          </button>
        </form>
      )}

      <div className="admin-panel">
        <div className="admin-section-heading">
          <div>
            <h2>All Staff Members</h2>
            <p>Search and manage hospital employees.</p>
          </div>

          <button className="admin-secondary-btn" onClick={resetFilters}>
            <RefreshCw size={15} /> Reset
          </button>
        </div>

        <div className="admin-toolbar">
          <div className="admin-search">
            <Search size={18} />
            <input
              placeholder="Search by name, email or staff ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="All">All Roles</option>
            <option value="Doctor">Doctor</option>
            <option value="Nurse">Nurse</option>
            <option value="Receptionist">Receptionist</option>
            <option value="Pharmacist">Pharmacist</option>
            <option value="Lab Technician">Lab Technician</option>
            <option value="Other">Other</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Staff ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Department</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredStaff.map((person) => (
                <tr key={person.id}>
                  <td>{person.staffId}</td>
                  <td>{person.name}</td>
                  <td>{person.email}</td>
                  <td>{person.phone}</td>
                  <td>{person.role}</td>
                  <td>{person.department}</td>
                  <td>
                    <button
                      className={`admin-status ${person.status.toLowerCase()}`}
                      onClick={() => toggleStatus(person.id)}
                      title="Click to change status"
                    >
                      {person.status}
                    </button>
                  </td>
                  <td>
                    <div className="admin-actions">
                      <button
                        className="admin-icon-btn view"
                        title="View"
                        onClick={() => setSelected(person)}
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        className="admin-icon-btn delete"
                        title="Delete"
                        onClick={() => deleteStaff(person.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredStaff.length === 0 && (
            <div className="admin-empty">
              <Users size={35} />
              <h3>No Staff Found</h3>
              <p>Try changing your search or filters.</p>
            </div>
          )}
        </div>
      </div>

      {selected && (
        <div className="admin-modal-overlay" onClick={() => setSelected(null)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-section-heading">
              <h2>Staff Details</h2>
              <button onClick={() => setSelected(null)}>
                <X size={20} />
              </button>
            </div>

            {Object.entries(selected)
              .filter(([key]) => key !== "id")
              .map(([key, value]) => (
                <div className="admin-detail-row" key={key}>
                  <span>{key.replace(/([A-Z])/g, " $1")}</span>
                  <strong>{value}</strong>
                </div>
              ))}

            <button
              className="admin-primary-btn admin-full-btn"
              onClick={() => setSelected(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminStaff;
