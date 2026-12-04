import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { apiRequest } from "../services/api";

function ForgotPassword() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const newPassword = watch("newPassword");

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      setServerError("");

      const response = await apiRequest("/auth/reset-password", {
        method: "POST",
        body: JSON.stringify({
          email: data.email.trim(),
          newPassword: data.newPassword,
          confirmPassword: data.confirmPassword,
        }),
      });

      if (response === "Password reset successful") {
        localStorage.removeItem("loggedInUser");
        localStorage.removeItem("userName");

        alert("Password Reset Successfully!");

        navigate("/login", { replace: true });
      } else {
        setServerError(
          typeof response === "string" ? response : "Password reset failed",
        );
      }
    } catch (error) {
      setServerError(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow p-4">
            <h2 className="text-center mb-4">Forgot Password</h2>

            {serverError && (
              <div className="alert alert-danger">{serverError}</div>
            )}

            <form onSubmit={handleSubmit(onSubmit)}>
              {/* EMAIL */}
              <div className="mb-3">
                <label className="form-label">Registered Email</label>

                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter registered email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Enter a valid email",
                    },
                  })}
                />

                {errors.email && (
                  <small className="text-danger">{errors.email.message}</small>
                )}
              </div>

              {/* NEW PASSWORD */}
              <div className="mb-3">
                <label className="form-label">New Password</label>

                <div className="input-group">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="form-control"
                    placeholder="Enter new password"
                    autoComplete="new-password"
                    {...register("newPassword", {
                      required: "New password is required",

                      minLength: {
                        value: 8,
                        message: "Minimum 8 characters required",
                      },

                      validate: {
                        uppercase: (value) =>
                          /[A-Z]/.test(value) ||
                          "One uppercase letter required",

                        number: (value) =>
                          /[0-9]/.test(value) || "One number required",

                        special: (value) =>
                          /[^A-Za-z0-9\s]/.test(value) ||
                          "One special character required",

                        maxBytes: (value) =>
                          new TextEncoder().encode(value).length <= 72 ||
                          "Password is too long",
                      },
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

                {errors.newPassword && (
                  <small className="text-danger">
                    {errors.newPassword.message}
                  </small>
                )}
              </div>

              {/* CONFIRM PASSWORD */}
              <div className="mb-3">
                <label className="form-label">Confirm Password</label>

                <div className="input-group">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    className="form-control"
                    placeholder="Confirm new password"
                    autoComplete="new-password"
                    {...register("confirmPassword", {
                      required: "Confirm password is required",

                      validate: (value) =>
                        value === newPassword || "Passwords do not match",
                    })}
                  />

                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>
                </div>

                {errors.confirmPassword && (
                  <small className="text-danger">
                    {errors.confirmPassword.message}
                  </small>
                )}
              </div>

              {/* RESET BUTTON */}
              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={loading}
              >
                {loading ? "Please wait..." : "Reset Password"}
              </button>
            </form>

            <p className="text-center mt-3">
              <Link to="/login">Back to Login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
