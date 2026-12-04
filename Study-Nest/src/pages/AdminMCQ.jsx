import { useState, useEffect } from "react";
import { apiRequest } from "../services/api";

function AdminMCQ() {
  const [courses, setCourses] = useState([]);
  const [topics, setTopics] = useState([]);
  const [mcqs, setMcqs] = useState([]);

  const [courseId, setCourseId] = useState("");
  const [topicId, setTopicId] = useState("");

  const [question, setQuestion] = useState("");
  const [optionA, setOptionA] = useState("");
  const [optionB, setOptionB] = useState("");
  const [optionC, setOptionC] = useState("");
  const [optionD, setOptionD] = useState("");
  const [correctAnswer, setCorrectAnswer] = useState("");

  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // HISTORY STATES
  const [openCourse, setOpenCourse] = useState("");
  const [openTopic, setOpenTopic] = useState("");

  // LOAD BACKEND DATA
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const [courseData, topicData, mcqData] = await Promise.all([
        apiRequest("/courses"),
        apiRequest("/topics"),
        apiRequest("/mcqs"),
      ]);

      if (
        !Array.isArray(courseData) ||
        !Array.isArray(topicData) ||
        !Array.isArray(mcqData)
      ) {
        throw new Error("Invalid backend response");
      }

      setCourses(courseData);
      setTopics(topicData);
      setMcqs(mcqData);
    } catch (err) {
      setError("Backend connection failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // FILTER TOPICS FOR ADD QUESTION FORM
  const filteredTopics = topics.filter(
    (topic) => String(topic.courseId) === String(courseId),
  );

  // GET COURSE TOPICS
  const getCourseTopics = (id) => {
    return topics.filter((topic) => String(topic.courseId) === String(id));
  };

  // GET COURSE QUESTIONS
  const getCourseQuestions = (id) => {
    return mcqs.filter((mcq) => String(mcq.courseId) === String(id));
  };

  // GET TOPIC QUESTIONS
  const getTopicQuestions = (cid, tid) => {
    return mcqs.filter(
      (mcq) =>
        String(mcq.courseId) === String(cid) &&
        String(mcq.topicId) === String(tid),
    );
  };

  // OPEN AND CLOSE COURSE HISTORY
  const toggleCourse = (id) => {
    const selectedId = String(id);

    setOpenCourse(openCourse === selectedId ? "" : selectedId);

    setOpenTopic("");
  };

  // OPEN AND CLOSE TOPIC HISTORY
  const toggleTopic = (id) => {
    const selectedId = String(id);

    setOpenTopic(openTopic === selectedId ? "" : selectedId);
  };

  // RESET QUESTION FORM
  const resetForm = () => {
    setQuestion("");
    setOptionA("");
    setOptionB("");
    setOptionC("");
    setOptionD("");
    setCorrectAnswer("");
    setEditId(null);
  };

  // ADD OR UPDATE MCQ
  const saveQuestion = async (e) => {
    e.preventDefault();

    if (saving) return;

    const options = [
      optionA.trim(),
      optionB.trim(),
      optionC.trim(),
      optionD.trim(),
    ];

    if (
      !courseId ||
      !topicId ||
      !question.trim() ||
      options.some((option) => !option) ||
      !correctAnswer
    ) {
      alert("Please fill all fields");
      return;
    }

    if (new Set(options).size !== 4) {
      alert("All four options must be different");
      return;
    }

    const validTopic = filteredTopics.some(
      (topic) => String(topic.id) === String(topicId),
    );

    if (!validTopic) {
      alert("Please select a valid topic");
      return;
    }

    const answers = {
      A: options[0],
      B: options[1],
      C: options[2],
      D: options[3],
    };

    const newQuestion = {
      courseId: Number(courseId),
      topicId: Number(topicId),
      question: question.trim(),
      optionA: options[0],
      optionB: options[1],
      optionC: options[2],
      optionD: options[3],
      correctAnswer: answers[correctAnswer],
    };

    try {
      setSaving(true);

      if (editId !== null) {
        const updated = await apiRequest(`/mcqs/${editId}`, {
          method: "PUT",
          body: JSON.stringify(newQuestion),
        });

        setMcqs((previous) =>
          previous.map((item) => (item.id === editId ? updated : item)),
        );

        alert("MCQ Updated Successfully!");
      } else {
        const saved = await apiRequest("/mcqs", {
          method: "POST",
          body: JSON.stringify(newQuestion),
        });

        setMcqs((previous) => [...previous, saved]);

        alert("MCQ Added Successfully!");
      }

      // AUTOMATICALLY OPEN SAVED QUESTION HISTORY
      setOpenCourse(String(courseId));
      setOpenTopic(String(topicId));

      resetForm();
    } catch (err) {
      alert("MCQ Save Failed: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  // EDIT MCQ
  const editQuestion = (mcq) => {
    setEditId(mcq.id);

    setCourseId(String(mcq.courseId));
    setTopicId(String(mcq.topicId));

    setQuestion(mcq.question);
    setOptionA(mcq.optionA);
    setOptionB(mcq.optionB);
    setOptionC(mcq.optionC);
    setOptionD(mcq.optionD);

    const options = {
      A: mcq.optionA,
      B: mcq.optionB,
      C: mcq.optionC,
      D: mcq.optionD,
    };

    const answer = Object.keys(options).find(
      (key) => options[key] === mcq.correctAnswer,
    );

    setCorrectAnswer(answer || "");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // DELETE MCQ
  const deleteQuestion = async (id) => {
    if (saving) return;

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this MCQ?",
    );

    if (!confirmDelete) return;

    try {
      setSaving(true);

      await apiRequest(`/mcqs/${id}`, {
        method: "DELETE",
      });

      setMcqs((previous) => previous.filter((item) => item.id !== id));

      if (editId === id) {
        resetForm();
      }

      alert("MCQ Deleted Successfully!");
    } catch (err) {
      alert("Delete Failed: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  // QUESTIONS WITHOUT VALID COURSE OR TOPIC
  const unassignedQuestions = mcqs.filter(
    (mcq) =>
      !courses.some((course) => String(course.id) === String(mcq.courseId)) ||
      !topics.some(
        (topic) =>
          String(topic.id) === String(mcq.topicId) &&
          String(topic.courseId) === String(mcq.courseId),
      ),
  );

  // QUESTION CARD
  const renderQuestion = (mcq, index) => (
    <div key={mcq.id} className="border rounded bg-white p-3 mb-3">
      <div className="d-flex justify-content-between flex-wrap gap-2">
        <h5 className="fw-bold">
          Q{index + 1}. {mcq.question}
        </h5>

        <div>
          <button
            className="btn btn-warning btn-sm me-2"
            onClick={() => editQuestion(mcq)}
            disabled={saving}
          >
            Edit
          </button>

          <button
            className="btn btn-danger btn-sm"
            onClick={() => deleteQuestion(mcq.id)}
            disabled={saving}
          >
            Delete
          </button>
        </div>
      </div>

      <p>A. {mcq.optionA}</p>
      <p>B. {mcq.optionB}</p>
      <p>C. {mcq.optionC}</p>
      <p>D. {mcq.optionD}</p>

      <p className="text-success fw-bold mb-0">
        Correct Answer: {mcq.correctAnswer}
      </p>
    </div>
  );

  return (
    <div className="container-fluid p-4">
      {/* HEADER */}

      <div className="mb-4">
        <h1 className="fw-bold">Manage MCQ Questions</h1>

        <p className="text-muted">Add, Edit and Delete MCQ Questions</p>
      </div>

      {/* ERROR MESSAGE */}

      {error && (
        <div className="alert alert-danger">
          {error}

          <button
            className="btn btn-outline-danger btn-sm ms-3"
            onClick={loadData}
            disabled={loading}
          >
            Retry
          </button>
        </div>
      )}

      {loading && <div className="alert alert-info">Loading MCQ data...</div>}

      {!loading && !error && courses.length === 0 && (
        <div className="alert alert-warning">
          No courses available in database.
        </div>
      )}

      {/* TOTAL STATISTICS */}

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card shadow-sm border-0 p-3 h-100">
            <h5>Total Courses</h5>

            <h2 className="text-primary fw-bold">
              {loading || error ? "--" : courses.length}
            </h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0 p-3 h-100">
            <h5>Total Topics</h5>

            <h2 className="text-success fw-bold">
              {loading || error ? "--" : topics.length}
            </h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0 p-3 h-100">
            <h5>Total MCQ Questions</h5>

            <h2 className="text-warning fw-bold">
              {loading || error ? "--" : mcqs.length}
            </h2>
          </div>
        </div>
      </div>

      {/* ADD / EDIT QUESTION FORM */}

      <div className="card shadow-sm border-0 p-4 mb-4">
        <h3 className="fw-bold mb-4">
          {editId !== null ? "✏️ Edit MCQ" : "📝 Add New MCQ"}
        </h3>

        <form onSubmit={saveQuestion}>
          <fieldset disabled={saving || loading || !!error}>
            {/* SELECT COURSE */}

            <div className="mb-3">
              <label className="form-label fw-bold">Select Course</label>

              <select
                className="form-select"
                value={courseId}
                required
                onChange={(e) => {
                  setCourseId(e.target.value);
                  setTopicId("");
                }}
              >
                <option value="">Select Course</option>

                {courses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.title || course.name}
                  </option>
                ))}
              </select>
            </div>

            {/* SELECT TOPIC */}

            <div className="mb-3">
              <label className="form-label fw-bold">Select Topic</label>

              <select
                className="form-select"
                value={topicId}
                required
                disabled={!courseId}
                onChange={(e) => setTopicId(e.target.value)}
              >
                <option value="">Select Topic</option>

                {filteredTopics.map((topic) => (
                  <option key={topic.id} value={topic.id}>
                    {topic.name}
                  </option>
                ))}
              </select>

              {courseId && filteredTopics.length === 0 && (
                <small className="text-danger">
                  No topics available for this course.
                </small>
              )}
            </div>

            {/* QUESTION */}

            <div className="mb-3">
              <label className="form-label fw-bold">Question</label>

              <textarea
                className="form-control"
                rows="3"
                maxLength={2000}
                placeholder="Enter your question"
                value={question}
                required
                onChange={(e) => setQuestion(e.target.value)}
              />
            </div>

            {/* OPTION A */}

            <div className="mb-3">
              <label className="form-label fw-bold">Option A</label>

              <input
                type="text"
                className="form-control"
                value={optionA}
                maxLength={255}
                required
                onChange={(e) => setOptionA(e.target.value)}
              />
            </div>

            {/* OPTION B */}

            <div className="mb-3">
              <label className="form-label fw-bold">Option B</label>

              <input
                type="text"
                className="form-control"
                value={optionB}
                maxLength={255}
                required
                onChange={(e) => setOptionB(e.target.value)}
              />
            </div>

            {/* OPTION C */}

            <div className="mb-3">
              <label className="form-label fw-bold">Option C</label>

              <input
                type="text"
                className="form-control"
                value={optionC}
                maxLength={255}
                required
                onChange={(e) => setOptionC(e.target.value)}
              />
            </div>

            {/* OPTION D */}

            <div className="mb-3">
              <label className="form-label fw-bold">Option D</label>

              <input
                type="text"
                className="form-control"
                value={optionD}
                maxLength={255}
                required
                onChange={(e) => setOptionD(e.target.value)}
              />
            </div>

            {/* CORRECT ANSWER */}

            <div className="mb-4">
              <label className="form-label fw-bold">Correct Answer</label>

              <select
                className="form-select"
                value={correctAnswer}
                required
                onChange={(e) => setCorrectAnswer(e.target.value)}
              >
                <option value="">Select Correct Answer</option>

                <option value="A">A. {optionA}</option>

                <option value="B">B. {optionB}</option>

                <option value="C">C. {optionC}</option>

                <option value="D">D. {optionD}</option>
              </select>
            </div>

            {/* SUBMIT BUTTON */}

            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving
                ? "Saving..."
                : editId !== null
                  ? "Update Question"
                  : "➕ Add Question"}
            </button>

            {editId !== null && (
              <button
                type="button"
                className="btn btn-secondary ms-2"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </fieldset>
        </form>
      </div>

      {/* SEPARATE MCQ HISTORY */}

      <div className="card shadow-sm border-0 p-4">
        <h3 className="fw-bold mb-2">📚 MCQ History</h3>

        <p className="text-muted mb-4">
          Select a course and topic to manage questions.
        </p>

        {loading ? (
          <p>Loading history...</p>
        ) : error ? (
          <p className="text-danger">Unable to load MCQ history.</p>
        ) : courses.length === 0 ? (
          <p className="text-muted">No courses available.</p>
        ) : (
          courses.map((course) => {
            const courseTopics = getCourseTopics(course.id);

            const courseQuestions = getCourseQuestions(course.id);

            const isCourseOpen = openCourse === String(course.id);

            return (
              <div
                key={course.id}
                className="border rounded mb-3 overflow-hidden"
              >
                {/* COURSE HEADER */}

                <button
                  type="button"
                  className="btn btn-light w-100 text-start p-3"
                  onClick={() => toggleCourse(course.id)}
                  aria-expanded={isCourseOpen}
                >
                  <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                    <h5 className="fw-bold mb-0">
                      📘 {course.title || course.name}
                    </h5>

                    <div className="d-flex align-items-center gap-3">
                      <span className="badge bg-primary">
                        {courseQuestions.length} Questions
                      </span>

                      <span>{isCourseOpen ? "▲" : "▼"}</span>
                    </div>
                  </div>
                </button>

                {/* COURSE TOPICS */}

                {isCourseOpen && (
                  <div className="p-3 bg-light">
                    {courseTopics.length === 0 ? (
                      <p className="text-muted">No topics available.</p>
                    ) : (
                      courseTopics.map((topic) => {
                        const topicQuestions = getTopicQuestions(
                          course.id,
                          topic.id,
                        );

                        const isTopicOpen = openTopic === String(topic.id);

                        return (
                          <div
                            key={topic.id}
                            className="border rounded mb-3 bg-white overflow-hidden"
                          >
                            {/* TOPIC HEADER */}

                            <button
                              type="button"
                              className="btn btn-white w-100 text-start p-3"
                              onClick={() => toggleTopic(topic.id)}
                              aria-expanded={isTopicOpen}
                            >
                              <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                                <h6 className="fw-bold mb-0">
                                  📂 {topic.name}
                                </h6>

                                <div className="d-flex align-items-center gap-3">
                                  <span className="badge bg-success">
                                    {topicQuestions.length} Questions
                                  </span>

                                  <span>{isTopicOpen ? "▲" : "▼"}</span>
                                </div>
                              </div>
                            </button>

                            {/* TOPIC QUESTIONS */}

                            {isTopicOpen && (
                              <div className="p-3 bg-light border-top">
                                <h5 className="fw-bold mb-3">
                                  {topic.name} MCQ Questions
                                </h5>

                                <p className="text-muted">
                                  Total Questions: {topicQuestions.length}
                                </p>

                                {topicQuestions.length === 0 ? (
                                  <div className="alert alert-info mb-0">
                                    No MCQ questions added yet.
                                  </div>
                                ) : (
                                  topicQuestions.map((mcq, index) =>
                                    renderQuestion(mcq, index),
                                  )
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}

        {/* UNASSIGNED QUESTIONS */}

        {!loading && !error && unassignedQuestions.length > 0 && (
          <div className="border rounded p-3 mt-3">
            <h5 className="text-danger fw-bold">Unassigned Questions</h5>

            <p className="text-muted">
              Edit these questions to select a valid course and topic.
            </p>

            {unassignedQuestions.map((mcq, index) =>
              renderQuestion(mcq, index),
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminMCQ;
