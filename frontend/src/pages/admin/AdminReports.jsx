
import React, { useState } from "react";
import {
  BarChart3,
  Users,
  CalendarDays,
  IndianRupee,
  Download,
  FileText,
  TrendingUp,
  RefreshCw,
} from "lucide-react";
import "./AdminPages.css";

function AdminReports() {
  const [period, setPeriod] = useState("This Month");

  const reports = [
    {
      title: "Patient Report",
      description: "Patient registration and patient activity.",
      icon: <Users size={24} />,
      total: "248",
      change: "+12%",
    },
    {
      title: "Appointment Report",
      description: "Scheduled, completed and cancelled appointments.",
      icon: <CalendarDays size={24} />,
      total: "186",
      change: "+8%",
    },
    {
      title: "Revenue Report",
      description: "Hospital income and billing summary.",
      icon: <IndianRupee size={24} />,
      total: "₹1,85,000",
      change: "+15%",
    },
    {
      title: "Staff Report",
      description: "Doctors and hospital staff overview.",
      icon: <Users size={24} />,
      total: "32",
      change: "+4%",
    },
  ];

  const appointmentData = [
    { month: "Jan", count: 45 },
    { month: "Feb", count: 60 },
    { month: "Mar", count: 52 },
    { month: "Apr", count: 75 },
    { month: "May", count: 68 },
    { month: "Jun", count: 90 },
  ];

  const maxCount = Math.max(...appointmentData.map((item) => item.count));

  const downloadReport = (title) => {
    const content = [
      "Hospital Management System Report",
      `Report: ${title}`,
      `Period: ${period}`,
      `Generated: ${new Date().toLocaleDateString("en-IN")}`,
      "",
      "This is a sample frontend report. Connect backend data before using it as an official report.",
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${title.toLowerCase().replaceAll(" ", "-")}.txt`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <span className="admin-eyebrow">ADMIN ANALYTICS</span>
          <h1>Reports & Analytics</h1>
          <p>Monitor hospital performance and activity.</p>
        </div>

        <select
          className="admin-period-select"
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
        >
          <option>This Week</option>
          <option>This Month</option>
          <option>Last 3 Months</option>
          <option>This Year</option>
        </select>
      </div>

      <div className="admin-stats-grid">
        {reports.map((report) => (
          <div className="admin-stat-card" key={report.title}>
            <div className="admin-report-icon">{report.icon}</div>
            <div>
              <p>{report.title}</p>
              <h2>{report.total}</h2>
              <span className="admin-report-change">
                <TrendingUp size={13} /> {report.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="admin-report-grid">
        <section className="admin-panel">
          <div className="admin-section-heading">
            <div>
              <h2>Appointment Overview</h2>
              <p>Sample monthly appointment activity.</p>
            </div>
            <BarChart3 size={22} color="#2563eb" />
          </div>

          <div className="admin-chart">
            {appointmentData.map((item) => (
              <div className="admin-chart-column" key={item.month}>
                <strong>{item.count}</strong>
                <div className="admin-chart-track">
                  <div
                    className="admin-chart-bar"
                    style={{
                      height: `${(item.count / maxCount) * 100}%`,
                    }}
                  />
                </div>
                <span>{item.month}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="admin-panel">
          <div className="admin-section-heading">
            <div>
              <h2>Appointment Status</h2>
              <p>Sample appointment distribution.</p>
            </div>
          </div>

          <div className="admin-status-summary">
            <div>
              <span className="status-dot green-dot" />
              <span>Completed</span>
              <strong>68%</strong>
            </div>
            <div className="admin-progress">
              <span style={{ width: "68%" }} />
            </div>

            <div>
              <span className="status-dot blue-dot" />
              <span>Scheduled</span>
              <strong>22%</strong>
            </div>
            <div className="admin-progress">
              <span style={{ width: "22%" }} />
            </div>

            <div>
              <span className="status-dot red-dot" />
              <span>Cancelled</span>
              <strong>10%</strong>
            </div>
            <div className="admin-progress">
              <span style={{ width: "10%" }} />
            </div>
          </div>
        </section>
      </div>

      <section className="admin-panel admin-report-list">
        <div className="admin-section-heading">
          <div>
            <h2>Available Reports</h2>
            <p>Generate and download sample report files.</p>
          </div>
          <RefreshCw size={19} color="#64748b" />
        </div>

        {[
          "Patient Report",
          "Appointment Report",
          "Revenue Report",
          "Staff Report",
        ].map((title) => (
          <div className="admin-report-row" key={title}>
            <div className="admin-report-file-icon">
              <FileText size={21} />
            </div>
            <div className="admin-report-file-info">
              <strong>{title}</strong>
              <span>Period: {period}</span>
            </div>
            <button
              className="admin-secondary-btn"
              onClick={() => downloadReport(title)}
            >
              <Download size={15} /> Download
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}

export default AdminReports;
