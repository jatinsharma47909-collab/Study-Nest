import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import courses from "../data/courses";
import studyNotes from "../data/studyNotes";
import "./TopicDetails.css";

function TopicDetails() {
  const { id, topicIndex } = useParams();

  const course = courses.find((course) => course.id === Number(id));

  const topic = course?.topics[Number(topicIndex)];

  const user = JSON.parse(localStorage.getItem("loggedInUser") || "null");

  const progressKey = `learningProgress_${user?.id}`;

  const [selectedTopic, setSelectedTopic] = useState("");
  const [materials, setMaterials] = useState([]);

  // STUDENT PROGRESS
  const [completedTopics, setCompletedTopics] = useState(() => {
    if (!user?.id) return [];

    try {
      const saved = JSON.parse(localStorage.getItem(progressKey) || "[]");

      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const BASE_URL = "http://localhost:8080";

  useEffect(() => {
    if (!topic) return;

    setSelectedTopic("");
    setMaterials([]);

    fetch(`${BASE_URL}/api/materials/subject/${encodeURIComponent(topic.name)}`)
      .then((res) => {
        if (!res.ok) throw new Error("Unable to load PDF");
        return res.json();
      })
      .then(setMaterials)
      .catch(console.error);
  }, [topic]);

  // TOPIC UNIQUE ID
  const getTopicKey = (subtopic) => {
    return JSON.stringify([Number(id), Number(topicIndex), subtopic]);
  };

  // CHECK COMPLETED TOPIC
  const isCompleted = (subtopic) => {
    return completedTopics.includes(getTopicKey(subtopic));
  };

  // MARK TOPIC AS COMPLETED
  const markAsCompleted = () => {
    if (!user?.id) {
      alert("Please login again");
      return;
    }

    if (!selectedTopic || !notes) return;

    const topicKey = getTopicKey(selectedTopic);

    if (completedTopics.includes(topicKey)) {
      return;
    }

    const updatedTopics = [...completedTopics, topicKey];

    localStorage.setItem(progressKey, JSON.stringify(updatedTopics));

    setCompletedTopics(updatedTopics);

    alert("Topic completed successfully!");
  };

  if (!course || !topic) {
    return <h2>Topic Not Found</h2>;
  }

  const notes = studyNotes[topic.name]?.[selectedTopic];

  // SUBJECT PROGRESS
  const totalTopics = topic.subtopics.length;

  const completedCount = topic.subtopics.filter((subtopic) =>
    isCompleted(subtopic),
  ).length;

  const progress =
    totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">{topic.name}</h1>

      {/* LEARNING PROGRESS */}
      <div className="card shadow-sm p-3 mb-4">
        <div className="d-flex justify-content-between mb-2">
          <strong>Learning Progress</strong>

          <strong className="text-primary">{progress}%</strong>
        </div>

        <div className="progress" style={{ height: "12px" }}>
          <div
            className="progress-bar bg-success"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <small className="text-muted mt-2">
          {completedCount} of {totalTopics} Topics Completed
        </small>
      </div>

      {!selectedTopic ? (
        <div className="row">
          {topic.subtopics.map((subtopic, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center">
                  <h4>{subtopic}</h4>

                  {isCompleted(subtopic) && (
                    <p className="text-success fw-bold">✓ Completed</p>
                  )}

                  <button
                    className="btn btn-primary"
                    onClick={() => setSelectedTopic(subtopic)}
                  >
                    {isCompleted(subtopic) ? "Read Again" : "Learn Now"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card shadow-sm p-4">
          <div>
            <button
              className="btn btn-secondary mb-4"
              onClick={() => setSelectedTopic("")}
            >
              ← Back to Topics
            </button>
          </div>

          <h1 className="text-primary mb-4">{selectedTopic}</h1>

          {notes ? (
            <>
              <h3>Definition</h3>
              <p>{notes.definition}</p>

              <h3>Uses</h3>

              <ul>
                {notes.uses.map((use, index) => (
                  <li key={index}>{use}</li>
                ))}
              </ul>

              <h3>Example</h3>

              <pre className="bg-dark text-white p-4 rounded">
                <code>{notes.example}</code>
              </pre>

              <h3>Output</h3>

              <div className="bg-light border rounded p-3">{notes.output}</div>
            </>
          ) : (
            <p>Notes not available yet.</p>
          )}

          <hr />

          <h3>📚 Additional PDF Notes</h3>

          {materials.length === 0 && <p>No PDF available</p>}

          {materials.map((material) => (
            <div className="border rounded p-3 mb-3" key={material.id}>
              <h5>{material.title}</h5>

              <a
                href={`${BASE_URL}${material.fileUrl}`}
                className="btn btn-success"
                download
              >
                Download PDF
              </a>
            </div>
          ))}

          {/* MARK AS COMPLETED */}
          {notes && (
            <div className="text-center mt-4">
              <button
                className="btn btn-success px-5"
                onClick={markAsCompleted}
                disabled={isCompleted(selectedTopic)}
              >
                {isCompleted(selectedTopic)
                  ? "✓ Topic Completed"
                  : "Mark as Completed"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default TopicDetails;
