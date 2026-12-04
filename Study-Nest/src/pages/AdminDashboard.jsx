import { useState, useEffect } from "react";
import { apiRequest } from "../services/api";
import courses from "../data/courses";

function AdminDashboard() {
  // DASHBOARD STATISTICS
  const [totalUsers, setTotalUsers] = useState(null);
  const [totalMaterials, setTotalMaterials] = useState(null);
  const [statsError, setStatsError] = useState("");

  // COMPLAINT STATES
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  // FEEDBACK STATES
  const [feedback, setFeedback] = useState([]);
  const [feedbackLoading, setFeedbackLoading] = useState(true);
  const [feedbackError, setFeedbackError] = useState("");

  // GET DASHBOARD STATISTICS
  const fetchStatistics = async () => {
    setStatsError("");

    const results = await Promise.allSettled([
      apiRequest("/users"),
      apiRequest("/materials"),
    ]);

    const usersResult = results[0];
    const materialsResult = results[1];

    if (
      usersResult.status === "fulfilled" &&
      Array.isArray(usersResult.value)
    ) {
      const students = usersResult.value.filter(
        (user) => String(user.role || "USER").toUpperCase() === "USER",
      );

      setTotalUsers(students.length);
    } else {
      setTotalUsers(null);
    }

    if (
      materialsResult.status === "fulfilled" &&
      Array.isArray(materialsResult.value)
    ) {
      setTotalMaterials(materialsResult.value.length);
    } else {
      setTotalMaterials(null);
    }

    if (
      usersResult.status === "rejected" ||
      materialsResult.status === "rejected" ||
      !Array.isArray(usersResult.value) ||
      !Array.isArray(materialsResult.value)
    ) {
      setStatsError("Some dashboard statistics could not be loaded.");
    }
  };

  // GET COMPLAINTS FROM BACKEND
  const fetchComplaints = async () => {
    try {
      const data = await apiRequest("/complaints");

      setComplaints(data);
    } catch (error) {
      console.error("Complaint Fetch Error:", error);

      alert("Complaints load nahi hui. Backend check karo.");
    } finally {
      setLoading(false);
    }
  };

  // GET FEEDBACK FROM BACKEND
  const fetchFeedback = async () => {
    try {
      setFeedbackLoading(true);
      setFeedbackError("");

      const data = await apiRequest("/feedbacks");

      if (!Array.isArray(data)) {
        throw new Error("Invalid feedback response");
      }

      setFeedback(data);
    } catch (error) {
      console.error("Feedback Fetch Error:", error);

      setFeedbackError("Feedback load nahi hua. Backend check karo.");
    } finally {
      setFeedbackLoading(false);
    }
  };

  // LOAD ALL DASHBOARD DATA
  useEffect(() => {
    fetchStatistics();
    fetchComplaints();
    fetchFeedback();
  }, []);

  // UPDATE COMPLAINT STATUS
  const updateComplaintStatus = async (id) => {
    try {
      const updatedComplaint = await apiRequest(`/complaints/${id}/status`, {
        method: "PUT",
        body: JSON.stringify({
          status: "RESOLVED",
        }),
      });

      setComplaints((prev) =>
        prev.map((item) => (item.id === id ? updatedComplaint : item)),
      );

      alert("Complaint marked as resolved!");
    } catch (error) {
      console.error("Status Update Error:", error);

      alert("Complaint status update nahi hua.");
    }
  };

  return (
    <div className="container-fluid p-4">
      {/* HEADER */}

      <div className="mb-4">
        <h1 className="fw-bold">Admin Dashboard</h1>

        <p className="text-muted">Welcome to StudyNest Admin Panel</p>
      </div>

      {/* STATISTICS ERROR */}

      {statsError && <div className="alert alert-warning">{statsError}</div>}

      {/* STATISTICS */}

      <div className="row g-4 mb-4">
        {/* TOTAL USERS */}

        <div className="col-md-3">
          <div className="card shadow-sm border-0 p-4 h-100">
            <h5 className="text-muted">Total Users</h5>

            <h2 className="fw-bold">{totalUsers ?? "--"}</h2>

            <p className="mb-0">Registered students</p>
          </div>
        </div>

        {/* COURSES */}

        <div className="col-md-3">
          <div className="card shadow-sm border-0 p-4 h-100">
            <h5 className="text-muted">Courses</h5>

            <h2 className="fw-bold">{courses.length}</h2>

            <p className="mb-0">Available courses</p>
          </div>
        </div>

        {/* MATERIALS */}

        <div className="col-md-3">
          <div className="card shadow-sm border-0 p-4 h-100">
            <h5 className="text-muted">Materials</h5>

            <h2 className="fw-bold">{totalMaterials ?? "--"}</h2>

            <p className="mb-0">Study materials</p>
          </div>
        </div>

        {/* DOWNLOADS */}

        <div className="col-md-3">
          <div className="card shadow-sm border-0 p-4 h-100">
            <h5 className="text-muted">Downloads</h5>

            <h2 className="fw-bold">--</h2>

            <p className="mb-0">Download tracking unavailable</p>
          </div>
        </div>
      </div>

      {/* QUICK ACTIONS */}

      <div className="card shadow-sm border-0 p-4 mb-4">
        <h3 className="fw-bold mb-3">Quick Actions</h3>

        <div className="d-flex gap-3 flex-wrap">
          <a href="/admin/users" className="btn btn-primary">
            👥 Manage Users
          </a>

          <a href="/admin/material" className="btn btn-success">
            📚 Add Material
          </a>

          <a href="/admin/mcq" className="btn btn-warning">
            📝 Manage MCQ Questions
          </a>

          <a href="/admin/scores" className="btn btn-info">
            🏆 Manage Scores
          </a>
        </div>
      </div>

      {/* COMPLAINTS FROM BACKEND */}

      <div className="card shadow-sm border-0 p-4 mb-4">
        <h3 className="fw-bold mb-3">📝 User Complaints</h3>

        {loading ? (
          <p className="text-muted">Loading complaints...</p>
        ) : complaints.length === 0 ? (
          <p className="text-muted">No complaints received.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-bordered align-middle">
              <thead className="table-light">
                <tr>
                  <th>User Name</th>
                  <th>Subject</th>
                  <th>Complaint</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {complaints.map((item) => (
                  <tr key={item.id}>
                    <td>{item.userName}</td>

                    <td>{item.subject}</td>

                    <td>{item.message}</td>

                    <td>
                      {item.createdAt
                        ? new Date(item.createdAt).toLocaleDateString()
                        : "-"}
                    </td>

                    <td>
                      <span
                        className={
                          item.status?.toUpperCase() === "RESOLVED"
                            ? "badge bg-success"
                            : "badge bg-warning text-dark"
                        }
                      >
                        {item.status || "PENDING"}
                      </span>
                    </td>

                    <td>
                      {item.status?.toUpperCase() !== "RESOLVED" && (
                        <button
                          className="btn btn-sm btn-success"
                          onClick={() => updateComplaintStatus(item.id)}
                        >
                          Mark Resolved
                        </button>
                      )}

                      {item.status?.toUpperCase() === "RESOLVED" && (
                        <span className="text-success">✔ Resolved</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* FEEDBACK FROM BACKEND */}

      <div className="card shadow-sm border-0 p-4">
        <h3 className="fw-bold mb-3">⭐ User Feedback</h3>

        {feedbackLoading ? (
          <p className="text-muted">Loading feedback...</p>
        ) : feedbackError ? (
          <div className="alert alert-danger">{feedbackError}</div>
        ) : feedback.length === 0 ? (
          <p className="text-muted">No feedback received.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-bordered align-middle">
              <thead className="table-light">
                <tr>
                  <th>User Name</th>
                  <th>Rating</th>
                  <th>Feedback</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {feedback.map((item) => (
                  <tr key={item.id}>
                    <td>{item.userName}</td>

                    <td>
                      <span className="text-warning">
                        {"⭐".repeat(
                          Math.max(0, Math.min(5, Number(item.rating) || 0)),
                        )}
                      </span>{" "}
                      ({item.rating}/5)
                    </td>

                    <td>{item.message}</td>

                    <td>
                      {item.date
                        ? new Date(item.date).toLocaleDateString("en-IN")
                        : "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
