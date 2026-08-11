import React from "react";
import { Link } from "react-router-dom";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
function AdminHome() {

  const logout = () => {
  localStorage.clear();
  window.location.href = "/";
};
  return (
    <div className="container mt-5">
      <div className="text-center mb-4">
        <h2 className="fw-bold">Admin Dashboard</h2>
        <p className="text-muted">
          Manage Users, Workers and Monitor Bookings
        </p>
      </div>

      <div className="row g-4">
        {/* Users */}
        <div className="col-md-4">
          <div className="card shadow h-100 text-center">
            <div className="card-body">
              <h3>👥</h3>
              <h5 className="card-title">View Users</h5>
              <p className="card-text">
                View and manage all registered users.
              </p>
              <Link to="/viewusers" className="btn btn-primary">
                Users
              </Link>
            </div>
          </div>
        </div>

        {/* Workers */}
        <div className="col-md-4">
          <div className="card shadow h-100 text-center">
            <div className="card-body">
              <h3>🛠️</h3>
              <h5 className="card-title">View Workers</h5>
              <p className="card-text">
                View and manage all workers.
              </p>
              <Link to="/ViewWorker" className="btn btn-success">
                Workers
              </Link>
            </div>
          </div>
        </div>

        

        {/* Pending */}
        <div className="col-md-4">
          <div className="card shadow h-100 text-center">
            <div className="card-body">
              <h3>⏳</h3>
              <h5 className="card-title">Pending Requests</h5>
              <p className="card-text">
                Check all pending bookings.
              </p>
              <Link to="/pending" className="btn btn-secondary">
                Pending
              </Link>
            </div>
          </div>
        </div>

        {/* Completed */}
        <div className="col-md-4">
          <div className="card shadow h-100 text-center">
            <div className="card-body">
              <h3>✅</h3>
              <h5 className="card-title">Completed Works</h5>
              <p className="card-text">
                View completed bookings.
              </p>
              <Link to="/completed" className="btn btn-info">
                Completed
              </Link>
            </div>
          </div>
        </div>

       
       
        {/* Cancelled */}
        <div className="col-md-4">
          <div className="card shadow h-100 text-center">
            <div className="card-body">
              <h3>❌</h3>
              <h5 className="card-title">Cancelled Requests</h5>
              <p className="card-text">
                View cancelled bookings.
              </p>
              <Link to="/cancelled" className="btn btn-danger">
                Cancelled
              </Link>
            </div>
          </div>
        </div>

        {/* Logout */}
<div className="col-md-4">
  <div className="card shadow h-100 text-center">
    <div className="card-body">
      <h3>🚪</h3>
      <h5 className="card-title">Logout</h5>
      <p className="card-text">
        Logout from the admin panel.
      </p>

      <button
        className="btn btn-danger"
        onClick={logout}
      >
        Logout
      </button>
    </div>
  </div>
</div>
      </div>
    </div>
  );
}

export default AdminHome;