import { useState, useEffect } from "react";
import {
  useParams,
  Link,
  useSearchParams,
  useLocation,
} from "react-router-dom";

import { apiRequest } from "../services/api";
import courses from "../data/courses";

// Normalize Names
const normalize = (name) =>
  String(name || "")
    .trim()
    .toLowerCase();

// ==============================
// MAIN MCQ COMPONENT
// ==============================

function MCQ() {
  const { topicName } = useParams();
  const [searchParams] = useSearchParams();
  const location = useLocation();

  const courseId = searchParams.get("course");

  const [backendCourses, setBackendCourses] = useState([]);
  const [backendTopics, setBackendTopics] = useState([]);
  const [allMCQs, setAllMCQs] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Backend Data
  useEffect(() => {
    let active = true;

    const loadData = async () => {
      try {
        setLoading(true);
        setError("");

        const [courseData, topicData, mcqData] = await Promise.all([
          apiRequest("/courses"),
          apiRequest("/topics"),
          apiRequest("/mcqs"),
        ]);

        if (!active) return;

        if (
          !Array.isArray(courseData) ||
          !Array.isArray(topicData) ||
          !Array.isArray(mcqData)
        ) {
          throw new Error("Invalid backend response");
        }

        setBackendCourses(courseData);
        setBackendTopics(topicData);
        setAllMCQs(mcqData);
      } catch (err) {
        if (active) {
          setError(err.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      active = false;
    };
  }, [location.key]);

  // Find Frontend Course
  const selectedCourse = courses.find(
    (course) => String(course.id) === courseId,
  );

  // Match Frontend Course With Database Course
  const getBackendCourse = (course) => {
    if (!course) return null;

    return backendCourses.find(
      (item) => normalize(item.title || item.name) === normalize(course.name),
    );
  };

  // Find Database Topic
  const getBackendTopic = (course, subjectName) => {
    const dbCourse = getBackendCourse(course);

    if (!dbCourse) return null;

    return backendTopics.find(
      (topic) =>
        String(topic.courseId) === String(dbCourse.id) &&
        normalize(topic.name) === normalize(subjectName),
    );
  };

  // Get Module-Wise Questions
  const getQuestions = (course, subjectName) => {
    const dbCourse = getBackendCourse(course);

    const dbTopic = getBackendTopic(course, subjectName);

    if (!dbCourse || !dbTopic) {
      return [];
    }

    return allMCQs
      .filter(
        (mcq) =>
          String(mcq.courseId) === String(dbCourse.id) &&
          String(mcq.topicId) === String(dbTopic.id),
      )
      .map((mcq) => ({
        id: mcq.id,
        question: mcq.question,
        options: [mcq.optionA, mcq.optionB, mcq.optionC, mcq.optionD],
        answer: mcq.correctAnswer,
      }));
  };

  // Loading
  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary"></div>

        <h4 className="mt-3">Loading MCQ Questions...</h4>
      </div>
    );
  }

  // Backend Error
  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">
          Failed to load MCQ questions: {error}
        </div>

        <button
          className="btn btn-primary"
          onClick={() => window.location.reload()}
        >
          Try Again
        </button>
      </div>
    );
  }

  // ==============================
  // MCQ TEST PAGE
  // ==============================

  if (topicName) {
    const dbCourse = getBackendCourse(selectedCourse);

    const questions = getQuestions(selectedCourse, topicName);

    return (
      <Quiz
        key={`${location.key}-${courseId}-${topicName}`}
        topicName={topicName}
        selectedCourse={selectedCourse}
        databaseCourseId={dbCourse?.id || null}
        questions={questions}
      />
    );
  }

  // ==============================
  // COURSE SUBJECTS PAGE
  // ==============================

  if (selectedCourse) {
    return (
      <div className="container py-5">
        <Link to="/mcq" className="btn btn-outline-primary mb-4">
          ← Back to Courses
        </Link>

        <div className="text-center mb-5">
          <h1 className="fw-bold text-primary">{selectedCourse.name}</h1>

          <p className="text-muted">Select a subject to start MCQ Test</p>
        </div>

        <div className="row g-4">
          {selectedCourse.topics.map((topic, index) => {
            const questions = getQuestions(selectedCourse, topic.name);

            return (
              <div className="col-md-4" key={index}>
                <div
                  className="card shadow-sm border-0 h-100"
                  style={{
                    borderRadius: "16px",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={topic.image}
                    alt={topic.name}
                    style={{
                      width: "100%",
                      height: "180px",
                      objectFit: "contain",
                      padding: "20px",
                    }}
                  />

                  <div className="card-body d-flex flex-column p-4">
                    <h3 className="fw-bold text-primary">{topic.name}</h3>

                    <p className="text-muted">
                      Practice your {topic.name} knowledge.
                    </p>

                    <p className="fw-semibold">
                      📝 {questions.length} Questions
                    </p>

                    {questions.length > 0 ? (
                      <Link
                        to={`/mcq/${encodeURIComponent(
                          topic.name,
                        )}?course=${selectedCourse.id}`}
                        className="btn btn-primary w-100 mt-auto"
                      >
                        Start MCQ Test →
                      </Link>
                    ) : (
                      <button
                        className="btn btn-secondary w-100 mt-auto"
                        disabled
                      >
                        Coming Soon
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ==============================
  // ALL COURSES PAGE
  // ==============================

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold">🧠 MCQ Practice</h1>

        <p className="text-muted">Select your course and test your knowledge</p>
      </div>

      <div className="row g-4">
        {courses.map((course) => {
          const totalQuestions = course.topics.reduce(
            (total, topic) => total + getQuestions(course, topic.name).length,
            0,
          );

          return (
            <div className="col-md-4" key={course.id}>
              <div
                className="card shadow-sm border-0 h-100"
                style={{
                  borderRadius: "16px",
                  overflow: "hidden",
                }}
              >
                <img
                  src={course.image}
                  alt={course.name}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                  }}
                />

                <div className="card-body d-flex flex-column p-4">
                  <h4 className="fw-bold text-primary">{course.name}</h4>

                  <p className="text-muted">{course.description}</p>

                  <p className="fw-semibold">
                    📚 {course.topics.length} Subjects
                  </p>

                  <p className="fw-semibold">
                    📝 {totalQuestions} MCQ Questions
                  </p>

                  <Link
                    to={`/mcq?course=${course.id}`}
                    className="btn btn-primary w-100 mt-auto"
                  >
                    View MCQ Tests →
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ==============================
// QUIZ COMPONENT
// ==============================

function Quiz({ topicName, selectedCourse, databaseCourseId, questions }) {
  const [quizQuestions] = useState(questions);

  const backLink = selectedCourse ? `/mcq?course=${selectedCourse.id}` : "/mcq";

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [selectedAnswer, setSelectedAnswer] = useState("");

  const [score, setScore] = useState(0);

  const [showResult, setShowResult] = useState(false);

  const [userAnswers, setUserAnswers] = useState([]);

  const [isSaving, setIsSaving] = useState(false);

  const [saveError, setSaveError] = useState("");

  const question = quizQuestions[currentQuestion];

  // ==============================
  // NEXT QUESTION / FINISH QUIZ
  // ==============================

  const handleNext = async () => {
    if (isSaving) return;

    if (!selectedAnswer) {
      alert("Please select an answer");
      return;
    }

    const answerData = {
      question: question.question,
      yourAnswer: selectedAnswer,
      correctAnswer: question.answer,
      isCorrect: selectedAnswer === question.answer,
    };

    const updatedAnswers = [...userAnswers, answerData];

    const finalScore = score + (answerData.isCorrect ? 1 : 0);

    setUserAnswers(updatedAnswers);
    setScore(finalScore);

    // Last Question
    if (currentQuestion === quizQuestions.length - 1) {
      setIsSaving(true);
      setSaveError("");

      let loggedInUser = {};

      try {
        loggedInUser = JSON.parse(localStorage.getItem("loggedInUser")) || {};
      } catch (err) {
        console.error(err);
      }

      const studentName =
        loggedInUser.name ||
        loggedInUser.username ||
        loggedInUser.fullName ||
        loggedInUser.email ||
        "Student";

      // Save Existing Local Score History
      try {
        let existingScores =
          JSON.parse(localStorage.getItem("quizScores")) || [];

        if (!Array.isArray(existingScores)) {
          existingScores = [];
        }

        const today = new Date();

        const formattedDate =
          `${String(today.getDate()).padStart(2, "0")}-` +
          `${String(today.getMonth() + 1).padStart(2, "0")}-` +
          `${today.getFullYear()}`;

        const newScore = {
          id: Date.now(),
          studentName,
          topic: topicName,
          course: selectedCourse?.name || "",
          score: finalScore,
          total: quizQuestions.length,
          date: formattedDate,
        };

        localStorage.setItem(
          "quizScores",
          JSON.stringify([...existingScores, newScore]),
        );
      } catch (err) {
        console.error("Local score error:", err);
      }

      // Save Score To MySQL
      try {
        const userId = Number(loggedInUser.id);

        if (!Number.isSafeInteger(userId) || userId <= 0) {
          throw new Error("Student ID not found. Please login again.");
        }

        const scoreData = {
          userId: userId,
          courseId: databaseCourseId,
          totalQuestions: quizQuestions.length,
          correctAnswers: finalScore,
          wrongAnswers: quizQuestions.length - finalScore,
          score: finalScore,
        };

        await apiRequest("/scores", {
          method: "POST",
          body: JSON.stringify(scoreData),
        });
      } catch (err) {
        setSaveError("Database score saving failed: " + err.message);
      } finally {
        setIsSaving(false);
        setShowResult(true);
      }
    } else {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer("");
    }
  };

  // Restart Quiz
  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer("");
    setScore(0);
    setUserAnswers([]);
    setShowResult(false);
    setIsSaving(false);
    setSaveError("");
  };

  // ==============================
  // NO QUESTIONS AVAILABLE
  // ==============================

  if (quizQuestions.length === 0) {
    return (
      <div className="container py-5 text-center">
        <h2>MCQ Not Available</h2>

        <p className="text-muted">
          Admin has not added questions for this module yet.
        </p>

        <Link to={backLink} className="btn btn-primary mt-3">
          ← Go Back
        </Link>
      </div>
    );
  }

  // ==============================
  // RESULT PAGE
  // ==============================

  if (showResult) {
    return (
      <div className="container py-5">
        <div className="text-center mb-5">
          <h1>🎉 Quiz Completed!</h1>

          <h2 className="mt-3 text-primary">
            Your Score: {score} / {quizQuestions.length}
          </h2>

          <p className="text-muted">Here is your complete answer review</p>
        </div>

        {saveError && <div className="alert alert-danger">{saveError}</div>}

        <div className="mx-auto" style={{ maxWidth: "800px" }}>
          {userAnswers.map((item, index) => (
            <div
              key={index}
              className={`card shadow-sm mb-4 ${
                item.isCorrect ? "border-success" : "border-danger"
              }`}
            >
              <div className="card-body">
                <h5 className="mb-3">
                  Q{index + 1}. {item.question}
                </h5>

                {item.isCorrect ? (
                  <div className="alert alert-success py-2">✅ Correct</div>
                ) : (
                  <div className="alert alert-danger py-2">❌ Wrong</div>
                )}

                <p className="mb-2">
                  <strong>Your Answer:</strong>{" "}
                  <span
                    className={item.isCorrect ? "text-success" : "text-danger"}
                  >
                    {item.yourAnswer}
                  </span>
                </p>

                <p className="mb-0">
                  <strong>Correct Answer:</strong>{" "}
                  <span className="text-success">{item.correctAnswer}</span>
                </p>
              </div>
            </div>
          ))}

          {/* FINAL SCORE */}

          <div className="card shadow text-center p-4 mt-4">
            <h3>🏆 Final Score</h3>

            <h1 className="text-primary mt-2">
              {score} / {quizQuestions.length}
            </h1>

            <h4 className="text-success">
              Percentage: {((score / quizQuestions.length) * 100).toFixed(0)}%
            </h4>

            <p className="text-success fw-bold">Correct Answers: {score}</p>

            <p className="text-danger fw-bold">
              Wrong Answers: {quizQuestions.length - score}
            </p>
          </div>

          {/* RESULT BUTTONS */}

          <div className="d-flex justify-content-center flex-wrap gap-3 mt-4">
            <button onClick={restartQuiz} className="btn btn-primary btn-lg">
              🔄 Retry Quiz
            </button>

            <Link to={backLink} className="btn btn-success btn-lg">
              📚 Back to Subjects
            </Link>

            <Link to="/mcq" className="btn btn-outline-primary btn-lg">
              Back to Courses
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ==============================
  // MCQ QUESTION PAGE
  // ==============================

  return (
    <div className="container py-5">
      <div className="mb-4">
        {!isSaving && (
          <Link to={backLink} className="btn btn-outline-primary">
            ← Back to Subjects
          </Link>
        )}
      </div>

      <div className="text-center mb-4">
        {selectedCourse && (
          <p className="text-muted fw-semibold">{selectedCourse.name}</p>
        )}

        <h1 className="fw-bold">🧠 {topicName.toUpperCase()} MCQ Practice</h1>

        <p className="text-muted">Test your {topicName} knowledge</p>

        <span className="badge bg-primary">
          Question {currentQuestion + 1} / {quizQuestions.length}
        </span>
      </div>

      <div
        className="card shadow p-4 mx-auto"
        style={{
          maxWidth: "700px",
          borderRadius: "16px",
        }}
      >
        {/* PROGRESS BAR */}

        <div className="progress mb-4" style={{ height: "10px" }}>
          <div
            className="progress-bar"
            style={{
              width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%`,
            }}
          />
        </div>

        {/* QUESTION */}

        <h4 className="mb-4">
          Q{currentQuestion + 1}. {question.question}
        </h4>

        {/* OPTIONS */}

        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => setSelectedAnswer(option)}
            disabled={isSaving}
            className={`btn text-start mb-3 p-3 ${
              selectedAnswer === option
                ? "btn-primary"
                : "btn-outline-secondary"
            }`}
          >
            {["A", "B", "C", "D"][index]}. {option}
          </button>
        ))}

        {/* NEXT BUTTON */}

        <button
          onClick={handleNext}
          disabled={isSaving}
          className="btn btn-primary mt-2"
        >
          {isSaving
            ? "Saving Score..."
            : currentQuestion === quizQuestions.length - 1
              ? "Finish Quiz"
              : "Next Question →"}
        </button>
      </div>
    </div>
  );
}

export default MCQ;
