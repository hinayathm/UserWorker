import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Login button clicked");

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:8000/api/login/check",
        {
          username: email,
          password: password,
        }
      );

      console.log("Login Response:", res.data);

      const role = res.data.role;

      // USER LOGIN
      if (role === "user") {
        localStorage.setItem("userlid", res.data.loginId);
        localStorage.setItem("userid", res.data.userId);

        alert("User Login Successful");
        navigate("/userhome");
      }

      // WORKER LOGIN
      else if (role === "worker") {
        localStorage.setItem("workerlid", res.data.loginId);
        localStorage.setItem("workerid", res.data.workerId);

        alert("Worker Login Successful");
        navigate("/workerhome");
      }

      // ADMIN LOGIN
      else if (role === "Admin" || role === "admin") {
        localStorage.setItem("adminlid", res.data.loginId);

        alert("Admin Login Successful");
        navigate("/adminhome");
      }

      else {
        alert("Role not found");
        console.log("Unknown Role:", role);
      }
    } catch (error) {
      console.log("Login Error:", error);

      if (error.response) {
        console.log("Error Data:", error.response.data);
        console.log("Error Status:", error.response.status);

        alert(
          error.response.data.message ||
            "Invalid Email or Password"
        );
      } else {
        alert("Server Connection Failed");
      }
    } finally {
      setLoading(false);
    }
  };

  

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <div
        className="card shadow p-4"
        style={{
          width: "100%",
          maxWidth: "450px",
          borderRadius: "15px",
        }}
      >
        <h2 className="text-center mb-4">Login</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <div className="text-center mt-4">
            <p>
              Signup :
              <Link to="/userreg" className="ms-2 me-2">
                User
              </Link>
              |
              <Link to="/workerreg" className="ms-2">
                Worker
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;