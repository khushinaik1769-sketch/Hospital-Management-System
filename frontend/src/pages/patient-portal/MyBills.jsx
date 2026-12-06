
import React, { useEffect, useState } from "react";
import { Receipt, RefreshCw } from "lucide-react";
import API from "../../services/api";
import "./MyBills.css";
function MyBills() {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBills = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/billing/my-bills");
      const result = response.data;

      setBills(
        Array.isArray(result.data)
          ? result.data
          : Array.isArray(result)
          ? result
          : []
      );
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load bills.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBills();
  }, []);

  if (loading) return <div className="portal-loading">Loading bills...</div>;

  return (
    <div className="portal-page">
      <div className="portal-header">
        <div>
          <h2>My Bills</h2>
          <p>View your hospital billing information.</p>
        </div>

        <button className="refresh-btn" onClick={fetchBills}>
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      {error && <div className="portal-error">{error}</div>}

      {bills.length === 0 ? (
        <div className="portal-empty">
          <Receipt size={40} />
          <h3>No Bills Found</h3>
          <p>Your billing records will appear here.</p>
        </div>
      ) : (
        <div className="portal-list">
          {bills.map((bill) => (
            <div className="portal-card" key={bill._id}>
              <div className="portal-card-top">
                <h3>{bill.billId || bill.invoiceNumber || "Hospital Bill"}</h3>
                <span className={`status ${
                  bill.status?.toLowerCase() === "paid"
                    ? "completed"
                    : "scheduled"
                }`}>
                  {bill.status || "Pending"}
                </span>
              </div>

              <p>Bill Date: {
                bill.createdAt
                  ? new Date(bill.createdAt).toLocaleDateString()
                  : "Not available"
              }</p>

              <p>Total Amount: ₹{bill.totalAmount ?? bill.amount ?? 0}</p>
              <p>Paid Amount: ₹{bill.paidAmount ?? 0}</p>
              <p>Payment Method: {bill.paymentMethod || "Not specified"}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyBills;
