import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import courses from "../data/courses";
import studyNotes from "../data/studyNotes";
import "./TopicDetails.css";

function TopicDetails() {
  const { id, topicIndex } = useParams();

  const course = courses.find((course) => course.id === Number(id));

  const topic = course?.topics[Number(topicIndex)];

  const [selectedTopic, setSelectedTopic] = useState("");
  const [materials, setMaterials] = useState([]);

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

  if (!course || !topic) {
    return <h2>Topic Not Found</h2>;
  }

  const notes = studyNotes[topic.name]?.[selectedTopic];

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">{topic.name}</h1>

      {!selectedTopic ? (
        <div className="row">
          {topic.subtopics.map((subtopic, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center">
                  <h4>{subtopic}</h4>

                  <button
                    className="btn btn-primary"
                    onClick={() => setSelectedTopic(subtopic)}
                  >
                    Learn Now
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
        </div>
      )}
    </div>
  );
}

export default TopicDetails;
