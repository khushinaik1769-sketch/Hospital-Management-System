
import React, { useEffect, useMemo, useState } from "react";
import {
  Receipt,
  Search,
  RefreshCw,
  IndianRupee,
  CheckCircle,
  Clock,
  AlertCircle,
  Eye,
  X,
} from "lucide-react";
import API from "../../services/api";
import "./AdminBilling.css";

function AdminBilling() {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedBill, setSelectedBill] = useState(null);

  // Fetch all bills
  const fetchBills = async () => {
    try {
      setLoading(true);
      setError("");

      // Admin endpoint: GET /api/v1/billing
      const response = await API.get("/billing");
      const result = response.data;

      const list = Array.isArray(result.data)
        ? result.data
        : Array.isArray(result)
        ? result
        : [];

      setBills(list);
    } catch (err) {
      console.error("Fetch bills error:", err);
      setError(
        err.response?.data?.message ||
          "Unable to load billing records. Please check the billing API."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBills();
  }, []);

  // Helpers
  const getPatientName = (bill) => {
    const patient = bill.patient;

    if (!patient) return "Unknown Patient";

    if (typeof patient === "string") return patient;

    return `${patient.firstName || ""} ${patient.lastName || ""}`.trim() ||
      "Unknown Patient";
  };

  const getBillId = (bill) =>
    bill.billId || bill.invoiceNumber || bill._id || "N/A";

  const getAmount = (bill) =>
    Number(bill.totalAmount ?? bill.amount ?? bill.grandTotal ?? 0);

  const getPaidAmount = (bill) =>
    Number(bill.paidAmount ?? 0);

  const getPendingAmount = (bill) =>
    Math.max(getAmount(bill) - getPaidAmount(bill), 0);

  const getStatus = (bill) =>
    (bill.status || "Pending").toLowerCase();

  const getStatusClass = (status) => {
    switch ((status || "").toLowerCase()) {
      case "paid":
        return "paid";
      case "partial":
      case "partially paid":
        return "partial";
      case "cancelled":
        return "cancelled";
      default:
        return "pending";
    }
  };

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  const formatDate = (date) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "N/A";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Search and filter
  const filteredBills = useMemo(() => {
    return bills.filter((bill) => {
      const patientName = getPatientName(bill).toLowerCase();
      const billId = getBillId(bill).toString().toLowerCase();
      const query = search.toLowerCase();

      const matchesSearch =
        patientName.includes(query) ||
        billId.includes(query) ||
        (bill.patient?.patientId || "").toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" ||
        getStatus(bill) === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [bills, search, statusFilter]);

  // Statistics
  const totalBills = bills.length;

  const paidBills = bills.filter(
    (bill) => getStatus(bill) === "paid"
  ).length;

  const pendingBills = bills.filter(
    (bill) => getStatus(bill) === "pending"
  ).length;

  const totalRevenue = bills.reduce(
    (sum, bill) => sum + getPaidAmount(bill),
    0
  );

  const totalPending = bills.reduce(
    (sum, bill) => sum + getPendingAmount(bill),
    0
  );

  return (
    <div className="admin-billing-page">
      {/* Header */}
      <div className="billing-page-header">
        <div>
          <span className="billing-eyebrow">ADMIN MANAGEMENT</span>
          <h1>Billing Management</h1>
          <p>Manage hospital invoices, payments and outstanding balances.</p>
        </div>

        <button
          className="billing-refresh-btn"
          onClick={fetchBills}
          disabled={loading}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="billing-error">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {/* Statistics */}
      <div className="billing-stats-grid">
        <div className="billing-stat-card">
          <div className="billing-stat-icon blue">
            <Receipt size={23} />
          </div>
          <div>
            <p>Total Bills</p>
            <h2>{loading ? "..." : totalBills}</h2>
          </div>
        </div>

        <div className="billing-stat-card">
          <div className="billing-stat-icon green">
            <CheckCircle size={23} />
          </div>
          <div>
            <p>Paid Bills</p>
            <h2>{loading ? "..." : paidBills}</h2>
          </div>
        </div>

        <div className="billing-stat-card">
          <div className="billing-stat-icon orange">
            <Clock size={23} />
          </div>
          <div>
            <p>Pending Bills</p>
            <h2>{loading ? "..." : pendingBills}</h2>
          </div>
        </div>

        <div className="billing-stat-card">
          <div className="billing-stat-icon purple">
            <IndianRupee size={23} />
          </div>
          <div>
            <p>Collected Revenue</p>
            <h2>{loading ? "..." : formatCurrency(totalRevenue)}</h2>
          </div>
        </div>
      </div>

      {/* Amount Summary */}
      <div className="billing-summary-grid">
        <div className="billing-summary-card">
          <span>Total Collected Amount</span>
          <h2>{formatCurrency(totalRevenue)}</h2>
          <small>Based on recorded paid amounts</small>
        </div>

        <div className="billing-summary-card pending-summary">
          <span>Outstanding Amount</span>
          <h2>{formatCurrency(totalPending)}</h2>
          <small>Calculated from total and paid amounts</small>
        </div>
      </div>

      {/* Bills Table */}
      <div className="billing-panel">
        <div className="billing-panel-header">
          <div>
            <h2>All Billing Records</h2>
            <p>
              Showing {filteredBills.length} of {bills.length} bills
            </p>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="billing-toolbar">
          <div className="billing-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search by patient name, patient ID or bill ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="billing-status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Payments</option>
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
            <option value="Partial">Partial</option>
            <option value="Partially Paid">Partially Paid</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>

        {loading ? (
          <div className="billing-loading">
            <RefreshCw className="billing-spinner" size={28} />
            <p>Loading billing records...</p>
          </div>
        ) : filteredBills.length === 0 ? (
          <div className="billing-empty">
            <Receipt size={45} />
            <h3>No Bills Found</h3>
            <p>Billing records will appear here when available.</p>

            <button
              onClick={() => {
                setSearch("");
                setStatusFilter("All");
              }}
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="billing-table-wrapper">
            <table className="billing-table">
              <thead>
                <tr>
                  <th>Bill ID</th>
                  <th>Patient</th>
                  <th>Bill Date</th>
                  <th>Total Amount</th>
                  <th>Paid Amount</th>
                  <th>Pending Amount</th>
                  <th>Payment Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredBills.map((bill) => (
                  <tr key={bill._id}>
                    <td>
                      <span className="billing-id">
                        {getBillId(bill)}
                      </span>
                    </td>

                    <td>
                      <div className="billing-patient">
                        <div className="billing-avatar">
                          {getPatientName(bill).charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <strong>{getPatientName(bill)}</strong>
                          <small>
                            {bill.patient?.patientId || "Patient"}
                          </small>
                        </div>
                      </div>
                    </td>

                    <td>
                      {formatDate(bill.createdAt || bill.billDate)}
                    </td>

                    <td className="billing-amount">
                      {formatCurrency(getAmount(bill))}
                    </td>

                    <td className="billing-paid-amount">
                      {formatCurrency(getPaidAmount(bill))}
                    </td>

                    <td className="billing-pending-amount">
                      {formatCurrency(getPendingAmount(bill))}
                    </td>

                    <td>
                      <span
                        className={`billing-status ${getStatusClass(
                          bill.status
                        )}`}
                      >
                        {bill.status || "Pending"}
                      </span>
                    </td>

                    <td>
                      <button
                        className="billing-view-btn"
                        title="View Bill Details"
                        onClick={() => setSelectedBill(bill)}
                      >
                        <Eye size={17} />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Bill Details Modal */}
      {selectedBill && (
        <div
          className="billing-modal-overlay"
          onClick={() => setSelectedBill(null)}
        >
          <div
            className="billing-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="billing-modal-header">
              <div>
                <h2>Bill Details</h2>
                <p>{getBillId(selectedBill)}</p>
              </div>

              <button
                className="billing-modal-close"
                onClick={() => setSelectedBill(null)}
                aria-label="Close bill details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="billing-modal-body">
              <div className="billing-detail-row">
                <span>Patient Name</span>
                <strong>{getPatientName(selectedBill)}</strong>
              </div>

              <div className="billing-detail-row">
                <span>Patient ID</span>
                <strong>
                  {selectedBill.patient?.patientId || "N/A"}
                </strong>
              </div>

              <div className="billing-detail-row">
                <span>Bill Date</span>
                <strong>
                  {formatDate(
                    selectedBill.createdAt || selectedBill.billDate
                  )}
                </strong>
              </div>

              <div className="billing-detail-row">
                <span>Total Amount</span>
                <strong>{formatCurrency(getAmount(selectedBill))}</strong>
              </div>

              <div className="billing-detail-row">
                <span>Paid Amount</span>
                <strong>{formatCurrency(getPaidAmount(selectedBill))}</strong>
              </div>

              <div className="billing-detail-row">
                <span>Pending Amount</span>
                <strong>
                  {formatCurrency(getPendingAmount(selectedBill))}
                </strong>
              </div>

              <div className="billing-detail-row">
                <span>Payment Method</span>
                <strong>{selectedBill.paymentMethod || "N/A"}</strong>
              </div>

              <div className="billing-detail-row">
                <span>Payment Status</span>
                <strong className={`billing-status ${getStatusClass(
                  selectedBill.status
                )}`}>
                  {selectedBill.status || "Pending"}
                </strong>
              </div>
            </div>

            <button
              className="billing-modal-done"
              onClick={() => setSelectedBill(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminBilling;
