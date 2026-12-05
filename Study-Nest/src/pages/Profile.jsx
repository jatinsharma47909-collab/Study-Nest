import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { apiRequest } from "../services/api";
import courses from "../data/courses";

function Profile() {
  const navigate = useNavigate();

  const [showComplaint, setShowComplaint] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // FEEDBACK STATES
  const [rating, setRating] = useState("");
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [feedbackLoading, setFeedbackLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem("loggedInUser") || "null");

  // STUDENT LEARNING PROGRESS
  const progressKey = `learningProgress_${user?.id}`;

  let completedTopics = [];

  try {
    const saved = JSON.parse(localStorage.getItem(progressKey) || "[]");

    completedTopics = user?.id && Array.isArray(saved) ? saved : [];
  } catch {
    completedTopics = [];
  }

  const completedSet = new Set(completedTopics);

  // CALCULATE ACTUAL PROGRESS
  let totalTopics = 0;
  let completedCount = 0;
  let coursesStarted = 0;

  courses.forEach((course) => {
    let courseTotal = 0;
    let courseCompleted = 0;

    course.topics.forEach((topic, topicIndex) => {
      (topic.subtopics || []).forEach((subtopic) => {
        courseTotal++;

        const topicKey = JSON.stringify([
          Number(course.id),
          topicIndex,
          subtopic,
        ]);

        if (completedSet.has(topicKey)) {
          courseCompleted++;
        }
      });
    });

    if (courseCompleted > 0) {
      coursesStarted++;
      totalTopics += courseTotal;
      completedCount += courseCompleted;
    }
  });

  const progress =
    totalTopics > 0 ? Math.floor((completedCount / totalTopics) * 100) : 0;

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("userName");
    navigate("/login");
  };

  // SUBMIT COMPLAINT TO BACKEND
  const submitComplaint = async () => {
    if (!subject.trim() || !message.trim()) {
      alert("Please enter subject and complaint message");
      return;
    }

    if (!user || !user.id) {
      alert("Please login again");
      navigate("/login");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:8080/api/complaints", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: user.id,
          userName: user.name,
          subject: subject,
          message: message,
        }),
      });

      if (!response.ok) {
        throw new Error("Complaint submission failed");
      }

      alert("Complaint submitted successfully!");

      setSubject("");
      setMessage("");
      setShowComplaint(false);
    } catch (error) {
      console.error("Complaint Error:", error);
      alert("Complaint submit nahi hui. Backend check karo.");
    } finally {
      setLoading(false);
    }
  };

  // SUBMIT FEEDBACK TO BACKEND
  const submitFeedback = async () => {
    if (feedbackLoading) return;

    if (!user || !user.id) {
      alert("Please login again");
      navigate("/login");
      return;
    }

    if (!rating || !feedbackMessage.trim()) {
      alert("Please select rating and enter feedback");
      return;
    }

    setFeedbackLoading(true);

    try {
      await apiRequest("/feedbacks", {
        method: "POST",
        body: JSON.stringify({
          userId: Number(user.id),
          userName: user.name,
          rating: Number(rating),
          message: feedbackMessage.trim(),
        }),
      });

      alert("Feedback submitted successfully!");

      setRating("");
      setFeedbackMessage("");
      setShowFeedback(false);
    } catch (error) {
      console.error("Feedback Error:", error);

      alert("Feedback submit nahi hua. Backend check karo.");
    } finally {
      setFeedbackLoading(false);
    }
  };

  return (
    <div className="container py-5">
      {/* PROFILE HEADER */}
      <div
        className="card border-0 shadow-sm mb-4"
        style={{
          borderRadius: "20px",
          background: "linear-gradient(135deg, #e3f2fd, #ede7f6)",
        }}
      >
        <div className="card-body p-4">
          <div className="d-flex align-items-center">
            <div
              className="rounded-circle d-flex align-items-center justify-content-center me-4"
              style={{
                width: "80px",
                height: "80px",
                background: "#6366f1",
                color: "white",
                fontSize: "32px",
                fontWeight: "bold",
              }}
            >
              {user?.name?.charAt(0).toUpperCase()}
            </div>

            <div>
              <p className="text-muted mb-1">Welcome back 👋</p>

              <h2 className="fw-bold mb-1">{user?.name}</h2>

              <p className="text-muted mb-0">{user?.email}</p>
            </div>
          </div>
        </div>
      </div>

      {/* DYNAMIC PROGRESS */}
      <div
        className="card border-0 shadow-sm mb-4"
        style={{ borderRadius: "20px" }}
      >
        <div className="card-body p-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
              <h4 className="fw-bold mb-1">📊 My Progress</h4>

              <p className="text-muted mb-0">Keep going, you're doing great!</p>
            </div>

            <h3 className="fw-bold text-primary">{progress}%</h3>
          </div>

          <div
            className="progress"
            style={{
              height: "14px",
              borderRadius: "10px",
            }}
          >
            <div
              className="progress-bar"
              style={{
                width: `${progress}%`,
                borderRadius: "10px",
                transition: "width 0.5s ease",
              }}
            ></div>
          </div>

          <div className="d-flex justify-content-between mt-3">
            <span className="text-muted">Courses Started</span>

            <span className="fw-bold">
              {coursesStarted} {coursesStarted === 1 ? "Course" : "Courses"}
            </span>
          </div>

          <div className="d-flex justify-content-between mt-2">
            <span className="text-muted">Topics Completed</span>

            <span className="fw-bold text-success">
              {completedCount} / {totalTopics}
            </span>
          </div>
        </div>
      </div>

      {/* OPTIONS */}
      <div className="row g-4">
        {/* MY LEARNING */}
        <div className="col-md-6">
          <div
            className="card border-0 shadow-sm h-100"
            style={{
              borderRadius: "20px",
              background: "#f3e8ff",
            }}
          >
            <div className="card-body p-4">
              <div className="fs-1 mb-2">📚</div>

              <h4 className="fw-bold">My Learning</h4>

              <p className="text-muted">
                View and continue your saved courses.
              </p>

              <button
                className="btn btn-primary rounded-pill px-4"
                onClick={() => navigate("/my-learning")}
              >
                View My Learning →
              </button>
            </div>
          </div>
        </div>

        {/* HELP / COMPLAINT */}
        <div className="col-md-6">
          <div
            className="card border-0 shadow-sm h-100"
            style={{
              borderRadius: "20px",
              background: "#ffe9ed",
            }}
          >
            <div className="card-body p-4">
              <div className="fs-1 mb-2">🆘</div>

              <h4 className="fw-bold">Help / Complaint</h4>

              <p className="text-muted">
                Have a problem? Let us know and get help.
              </p>

              <button
                className="btn btn-outline-danger rounded-pill px-4"
                onClick={() => {
                  setShowComplaint(true);
                  setShowFeedback(false);
                }}
              >
                Contact Support →
              </button>
            </div>
          </div>
        </div>

        {/* FEEDBACK */}
        <div className="col-md-6">
          <div
            className="card border-0 shadow-sm h-100"
            style={{
              borderRadius: "20px",
              background: "#fff5d6",
            }}
          >
            <div className="card-body p-4">
              <div className="fs-1 mb-2">⭐</div>

              <h4 className="fw-bold">Feedback</h4>

              <p className="text-muted">
                Share your experience and help us improve.
              </p>

              <button
                className="btn btn-outline-warning rounded-pill px-4"
                onClick={() => {
                  setShowFeedback(true);
                  setShowComplaint(false);
                }}
              >
                Give Feedback →
              </button>
            </div>
          </div>
        </div>

        {/* KEEP LEARNING */}
        <div className="col-md-6">
          <div
            className="card border-0 shadow-sm h-100"
            style={{
              borderRadius: "20px",
              background: "#e8f5e9",
            }}
          >
            <div className="card-body p-4">
              <div className="fs-1 mb-2">🎓</div>

              <h4 className="fw-bold">Keep Learning!</h4>

              <p className="text-muted">
                Learn new skills and complete your courses.
              </p>

              <button
                className="btn btn-success rounded-pill px-4"
                onClick={() => navigate("/courses")}
              >
                Explore Courses →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* COMPLAINT FORM */}
      {showComplaint && (
        <div
          className="card border-0 shadow-sm mt-4"
          style={{ borderRadius: "20px" }}
        >
          <div className="card-body p-4">
            <h4 className="fw-bold mb-3">📝 Submit Your Complaint</h4>

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter complaint subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />

            <textarea
              className="form-control mb-3"
              rows="4"
              placeholder="Write your complaint..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            ></textarea>

            <button
              className="btn btn-danger rounded-pill px-4"
              onClick={submitComplaint}
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Complaint"}
            </button>

            <button
              className="btn btn-secondary rounded-pill px-4 ms-2"
              onClick={() => setShowComplaint(false)}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* FEEDBACK FORM */}
      {showFeedback && (
        <div
          className="card border-0 shadow-sm mt-4"
          style={{ borderRadius: "20px" }}
        >
          <div className="card-body p-4">
            <h4 className="fw-bold mb-3">⭐ Give Your Feedback</h4>

            <input
              type="text"
              className="form-control mb-3"
              value={user?.name || ""}
              readOnly
            />

            <select
              className="form-select mb-3"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              disabled={feedbackLoading}
            >
              <option value="">Select Rating</option>
              <option value="1">⭐ 1 Star</option>
              <option value="2">⭐⭐ 2 Stars</option>
              <option value="3">⭐⭐⭐ 3 Stars</option>
              <option value="4">⭐⭐⭐⭐ 4 Stars</option>
              <option value="5">⭐⭐⭐⭐⭐ 5 Stars</option>
            </select>

            <textarea
              className="form-control mb-3"
              rows="4"
              placeholder="Write your feedback..."
              value={feedbackMessage}
              onChange={(e) => setFeedbackMessage(e.target.value)}
              maxLength={2000}
              disabled={feedbackLoading}
            ></textarea>

            <button
              className="btn btn-warning rounded-pill px-4"
              onClick={submitFeedback}
              disabled={feedbackLoading}
            >
              {feedbackLoading ? "Submitting..." : "Submit Feedback"}
            </button>

            <button
              className="btn btn-secondary rounded-pill px-4 ms-2"
              onClick={() => setShowFeedback(false)}
              disabled={feedbackLoading}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* LOGOUT */}
      <div className="text-center mt-5">
        <button onClick={logout} className="btn btn-danger rounded-pill px-5">
          🚪 Logout
        </button>
      </div>
    </div>
  );
}

export default Profile;
