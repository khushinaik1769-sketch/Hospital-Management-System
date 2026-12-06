
import React, { useEffect, useMemo, useState } from "react";
import {
  Search,
  RefreshCw,
  Receipt,
  IndianRupee,
  CreditCard,
  Eye,
} from "lucide-react";
import ReceptionistSidebar from "./ReceptionistSidebar";
import ReceptionistNavbar from "./ReceptionistNavbar";
import "./ReceptionistBilling.css";

// Billing API integration will be added after confirming your api.js functions.
const ReceptionistBilling = () => {
  const [bills, setBills] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(false);

  // Temporary sample data for the billing UI.
  // Replace this with your backend billing API after it is available.
  const sampleBills = [
    {
      _id: "BILL-1001",
      patientName: "Rahul Patil",
      service: "General Consultation",
      amount: 500,
      paymentMethod: "Cash",
      paymentStatus: "Paid",
      date: "2026-12-01",
    },
    {
      _id: "BILL-1002",
      patientName: "Priya Sharma",
      service: "Blood Test",
      amount: 1200,
      paymentMethod: "UPI",
      paymentStatus: "Pending",
      date: "2026-12-02",
    },
    {
      _id: "BILL-1003",
      patientName: "Amit Deshmukh",
      service: "X-Ray",
      amount: 800,
      paymentMethod: "Card",
      paymentStatus: "Paid",
      date: "2026-12-03",
    },
  ];

  useEffect(() => {
    setLoading(true);
    setBills(sampleBills);
    setLoading(false);
  }, []);

  const filteredBills = useMemo(() => {
    return bills.filter((bill) => {
      const query = search.toLowerCase();

      const searchMatch =
        String(bill.patientName || "").toLowerCase().includes(query) ||
        String(bill._id || "").toLowerCase().includes(query) ||
        String(bill.service || "").toLowerCase().includes(query);

      const statusMatch =
        statusFilter === "all" ||
        String(bill.paymentStatus).toLowerCase() === statusFilter;

      return searchMatch && statusMatch;
    });
  }, [bills, search, statusFilter]);

  const totalAmount = bills.reduce(
    (sum, bill) => sum + Number(bill.amount || 0),
    0
  );

  const paidAmount = bills
    .filter((bill) => bill.paymentStatus?.toLowerCase() === "paid")
    .reduce((sum, bill) => sum + Number(bill.amount || 0), 0);

  const pendingAmount = bills
    .filter((bill) => bill.paymentStatus?.toLowerCase() === "pending")
    .reduce((sum, bill) => sum + Number(bill.amount || 0), 0);

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  const getStatusClass = (status) =>
    status?.toLowerCase() === "paid"
      ? "billing-paid"
      : "billing-pending";

  const refreshBills = () => {
    // Refresh will call the backend billing API after integration.
    setBills([...sampleBills]);
  };

  return (
    <div className="receptionist-layout">
      <ReceptionistSidebar />

      <div className="receptionist-main">
        <ReceptionistNavbar />

        <main className="receptionist-billing-page">
          <div className="billing-heading">
            <div>
              <h1>Billing & Payments</h1>
              <p>View patient bills and payment information</p>
            </div>
          </div>

          <div className="billing-stats-grid">
            <div className="billing-stat-card">
              <div className="billing-stat-icon blue">
                <Receipt size={23} />
              </div>
              <div>
                <span>Total Bills</span>
                <h2>{bills.length}</h2>
              </div>
            </div>

            <div className="billing-stat-card">
              <div className="billing-stat-icon green">
                <IndianRupee size={23} />
              </div>
              <div>
                <span>Paid Amount</span>
                <h2>{formatCurrency(paidAmount)}</h2>
              </div>
            </div>

            <div className="billing-stat-card">
              <div className="billing-stat-icon orange">
                <CreditCard size={23} />
              </div>
              <div>
                <span>Pending Amount</span>
                <h2>{formatCurrency(pendingAmount)}</h2>
              </div>
            </div>

            <div className="billing-stat-card">
              <div className="billing-stat-icon purple">
                <IndianRupee size={23} />
              </div>
              <div>
                <span>Total Amount</span>
                <h2>{formatCurrency(totalAmount)}</h2>
              </div>
            </div>
          </div>

          <section className="billing-table-card">
            <div className="billing-toolbar">
              <div className="billing-search">
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Search patient, bill ID or service..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="billing-actions">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">All Payments</option>
                  <option value="paid">Paid</option>
                  <option value="pending">Pending</option>
                </select>

                <button onClick={refreshBills} className="billing-refresh-btn">
                  <RefreshCw size={16} />
                  Refresh
                </button>
              </div>
            </div>

            {loading ? (
              <div className="billing-message">Loading bills...</div>
            ) : filteredBills.length === 0 ? (
              <div className="billing-message">No bills found.</div>
            ) : (
              <div className="billing-table-wrapper">
                <table className="billing-table">
                  <thead>
                    <tr>
                      <th>Bill ID</th>
                      <th>Patient</th>
                      <th>Service</th>
                      <th>Date</th>
                      <th>Amount</th>
                      <th>Method</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredBills.map((bill) => (
                      <tr key={bill._id}>
                        <td>{bill._id}</td>
                        <td>{bill.patientName}</td>
                        <td>{bill.service}</td>
                        <td>
                          {new Date(bill.date).toLocaleDateString("en-IN")}
                        </td>
                        <td>
                          <strong>{formatCurrency(bill.amount)}</strong>
                        </td>
                        <td>{bill.paymentMethod}</td>
                        <td>
                          <span
                            className={`billing-status ${getStatusClass(
                              bill.paymentStatus
                            )}`}
                          >
                            {bill.paymentStatus}
                          </span>
                        </td>
                        <td>
                          <button
                            className="billing-view-btn"
                            title="View bill"
                            onClick={() =>
                              window.alert(
                                `Bill: ${bill._id}\nPatient: ${bill.patientName}\nAmount: ${formatCurrency(bill.amount)}`
                              )
                            }
                          >
                            <Eye size={17} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="billing-footer">
              Showing {filteredBills.length} of {bills.length} bills
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default ReceptionistBilling;
