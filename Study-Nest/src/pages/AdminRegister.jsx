import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../services/api";

function AdminRegister() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    adminCode: "",
  });

  const [loading, setLoading] = useState(false);
  const [passwordError, setPasswordError] = useState("");

  // Password Validation
  const validatePassword = (password) => {
    if (!password) {
      return "Password is required";
    }

    if (password.length < 8) {
      return "Password must contain minimum 8 characters";
    }

    if (!/[A-Z]/.test(password)) {
      return "Password must contain one uppercase letter";
    }

    if (!/[0-9]/.test(password)) {
      return "Password must contain one number";
    }

    if (!/[^A-Za-z0-9\s]/.test(password)) {
      return "Password must contain one special character";
    }

    return "";
  };

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "password") {
      setPasswordError(validatePassword(value));
    }
  };

  // Register Admin
  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationError = validatePassword(formData.password);

    if (validationError) {
      setPasswordError(validationError);
      return;
    }

    setLoading(true);

    try {
      const response = await apiRequest("/auth/register-admin", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          "X-Admin-Code": formData.adminCode,
        },

        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
        }),
      });

      if (response === "Admin Registration Successful") {
        alert(response);
        navigate("/login");
      } else {
        alert(response);
      }
    } catch (error) {
      alert(error.message || "Registration Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow p-4">
            <h2 className="text-center mb-4">Admin Registration</h2>

            <form onSubmit={handleSubmit}>
              {/* Admin Name */}

              <div className="mb-3">
                <label>Admin Name</label>

                <input
                  type="text"
                  name="name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Email */}

              <div className="mb-3">
                <label>Email</label>

                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Phone Number */}

              <div className="mb-3">
                <label>Phone Number</label>

                <input
                  type="tel"
                  name="phone"
                  className="form-control"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Password */}

              <div className="mb-3">
                <label>Password</label>

                <input
                  type="password"
                  name="password"
                  className={`form-control ${
                    passwordError ? "is-invalid" : ""
                  }`}
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />

                {passwordError && (
                  <small className="text-danger">{passwordError}</small>
                )}

                <small className="text-muted d-block mt-1">
                  Minimum 8 characters, 1 uppercase letter, 1 number and 1
                  special symbol.
                </small>
              </div>

              {/* Admin Registration Code */}

              <div className="mb-3">
                <label>Admin Registration Code</label>

                <input
                  type="password"
                  name="adminCode"
                  className="form-control"
                  value={formData.adminCode}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Register Button */}

              <button
                type="submit"
                className="btn btn-dark w-100"
                disabled={loading}
              >
                {loading ? "Registering..." : "Register Admin"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminRegister;
