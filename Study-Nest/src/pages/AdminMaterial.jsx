import { useState, useEffect, useRef } from "react";

function AdminMaterial() {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [file, setFile] = useState(null);
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(false);

  const fileRef = useRef(null);

  const BASE_URL = "http://localhost:8080";

  // Get All Materials
  const fetchMaterials = async () => {
    try {
      const response = await fetch(`${BASE_URL}/api/materials`);

      if (!response.ok) {
        throw new Error("Unable to load materials");
      }

      const data = await response.json();

      setMaterials(data);
    } catch (error) {
      alert(error.message);
    }
  };

  useEffect(() => {
    fetchMaterials();
  }, []);

  // Upload PDF
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !subject || !file) {
      alert("Please fill all fields");
      return;
    }

    const formData = new FormData();

    formData.append("title", title);
    formData.append("subject", subject);
    formData.append("file", file);

    setLoading(true);

    try {
      const response = await fetch(`${BASE_URL}/api/materials/upload`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Material upload failed");
      }

      alert("Material Added Successfully!");

      setTitle("");
      setSubject("");
      setFile(null);

      fileRef.current.value = "";

      fetchMaterials();
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Delete Material
  const deleteMaterial = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this material?",
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(`${BASE_URL}/api/materials/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Material delete failed");
      }

      alert("Material Deleted Successfully!");

      fetchMaterials();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="container-fluid p-4">
      <h1 className="fw-bold">Add New Material</h1>

      <p className="text-muted">Add study material for students</p>

      <form
        onSubmit={handleSubmit}
        className="card shadow-sm border-0 p-4 mt-4"
      >
        <div className="mb-3">
          <label className="form-label fw-bold">Material Title</label>

          <input
            type="text"
            className="form-control"
            placeholder="Enter material title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-bold">Subject</label>

          <select
            className="form-select"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          >
            <option value="">Select Subject</option>
            <option value="HTML">HTML</option>
            <option value="CSS">CSS</option>
            <option value="JavaScript">JavaScript</option>
            <option value="React">React</option>
            <option value="Java">Java</option>
            <option value="Database">Database</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label fw-bold">Upload PDF</label>

          <input
            ref={fileRef}
            type="file"
            className="form-control"
            accept=".pdf"
            onChange={(e) => setFile(e.target.files[0])}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Uploading..." : "➕ Add Material"}
        </button>
      </form>

      {/* Manage Materials */}

      <div className="card shadow-sm border-0 p-4 mt-4">
        <h3 className="fw-bold mb-3">Manage Materials</h3>

        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Material Title</th>
                <th>Subject</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {materials.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center">
                    No Materials Found
                  </td>
                </tr>
              ) : (
                materials.map((material) => (
                  <tr key={material.id}>
                    <td>{material.id}</td>

                    <td>{material.title}</td>

                    <td>{material.subject}</td>

                    <td>
                      <a
                        href={`${BASE_URL}${material.fileUrl}`}
                        className="btn btn-success btn-sm me-2"
                        download
                      >
                        Download
                      </a>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteMaterial(material.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminMaterial;
