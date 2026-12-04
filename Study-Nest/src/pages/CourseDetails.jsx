import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import courses from "../data/courses";

function CourseDetails() {
  const { id } = useParams();

  const course = courses.find((item) => item.id === Number(id));

  const [materials, setMaterials] = useState([]);
  const [materialError, setMaterialError] = useState("");

  const BASE_URL = "http://localhost:8080";

  // My Learning
  useEffect(() => {
    if (!course) return;

    const savedCourses = JSON.parse(localStorage.getItem("myLearning")) || [];

    if (!savedCourses.includes(course.id)) {
      const updatedCourses = [...savedCourses, course.id];

      localStorage.setItem("myLearning", JSON.stringify(updatedCourses));
    }
  }, [course]);

  // Get Subject Wise PDF Materials
  useEffect(() => {
    if (!course) return;

    const fetchMaterials = async () => {
      setMaterials([]);
      setMaterialError("");

      try {
        const response = await fetch(
          `${BASE_URL}/api/materials/subject/${encodeURIComponent(course.name)}`,
        );

        if (!response.ok) {
          throw new Error("Unable to load study materials");
        }

        const data = await response.json();

        setMaterials(data);
      } catch (error) {
        setMaterialError(error.message);
      }
    };

    fetchMaterials();
  }, [course]);

  if (!course) {
    return <h2 className="text-center mt-5">Course Not Found</h2>;
  }

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <img
          src={course.image}
          alt={course.name}
          style={{
            width: "100%",
            maxWidth: "1100px",
            height: "300px",
          }}
        />

        <h1 className="text-primary mt-4">Master {course.name} 🚀</h1>

        <p>{course.description}</p>
      </div>

      <h2 className="mb-4 text-center">🎓 What You’ll Learn</h2>

      <div className="row">
        {course.topics.map((topic, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card h-100 shadow">
              <img
                src={topic.image}
                alt={topic.name}
                style={{
                  width: "100%",
                  height: "180px",
                  objectFit: "contain",
                }}
              />

              <div className="card-body text-center">
                <h4>{topic.name}</h4>

                <Link
                  to={`/courses/${course.id}/topic/${index}`}
                  className="btn mt-2"
                  style={{
                    backgroundColor: "#6f42c1",
                    color: "white",
                    borderRadius: "6px",
                  }}
                >
                  Learn More →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Study Material Section */}

      <div className="card shadow border-0 p-4 mt-5">
        <h2 className="text-center text-primary mb-4">
          📚 Study Material - PDF Notes
        </h2>

        {materialError ? (
          <p className="text-danger text-center">{materialError}</p>
        ) : materials.length === 0 ? (
          <p className="text-muted text-center">No study materials available</p>
        ) : (
          materials.map((material) => (
            <div
              key={material.id}
              className="d-flex justify-content-between align-items-center border rounded p-3 mb-3"
            >
              <div>
                <h5 className="mb-1">📄 {material.title}</h5>

                <small className="text-muted">
                  Subject: {material.subject}
                </small>
              </div>

              <a
                href={`${BASE_URL}${material.fileUrl}`}
                className="btn btn-success"
                download
              >
                ⬇ Download PDF
              </a>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default CourseDetails;
