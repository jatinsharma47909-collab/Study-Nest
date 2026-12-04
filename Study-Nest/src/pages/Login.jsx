import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { apiRequest } from "../services/api";

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // CLEAR PREVIOUS LOGIN
  useEffect(() => {
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("userName");
  }, []);

  const onSubmit = async (data) => {
    try {
      setLoading(true);

      const response = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email: data.email,
          password: data.password,
        }),
      });

      if (!response || !response.id) {
        alert("Invalid Email or Password");
        return;
      }

      const role = response.role?.toUpperCase();

      if (role !== "ADMIN" && role !== "USER") {
        alert("Invalid user role");
        return;
      }

      localStorage.setItem("loggedInUser", JSON.stringify(response));
      localStorage.setItem("userName", response.name || "");

      // ADMIN LOGIN
      if (role === "ADMIN") {
        navigate("/admin/dashboard", { replace: true });
      }

      // STUDENT LOGIN
      else {
        navigate("/home", { replace: true });
      }
    } catch (error) {
      alert(error.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow p-4">
            <h2 className="text-center mb-4">Login</h2>

            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="mb-3">
                <label className="form-label">Email</label>

                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter email"
                  {...register("email", {
                    required: "Email required",
                  })}
                />

                {errors.email && (
                  <small className="text-danger">{errors.email.message}</small>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>

                <div className="input-group">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="form-control"
                    placeholder="Enter password"
                    {...register("password", {
                      required: "Password required",
                    })}
                  />

                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>

                {errors.password && (
                  <small className="text-danger">
                    {errors.password.message}
                  </small>
                )}
              </div>

              {/* FORGOT PASSWORD LINK */}
              <div className="text-end mb-3">
                <Link to="/forgot-password" className="text-primary">
                  Forgot Password?
                </Link>
              </div>

              {/* LOGIN BUTTON */}
              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={loading}
              >
                {loading ? "Please wait..." : "Login"}
              </button>
            </form>

            <p className="text-center mt-3">
              Don't have an account?{" "}
              <Link to="/register">Create a new account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
