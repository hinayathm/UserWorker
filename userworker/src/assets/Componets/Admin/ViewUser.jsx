import axios from "axios";
import React, { useEffect, useState } from "react";
import { Navbar, Nav, Container, Button,Card, Row, Col, } from "react-bootstrap";
import { Link } from "react-router-dom";


function ViewUser() {
  const [users, setUsers] = useState([]);

  const getUsers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8000/api/admin/viewusers"
      );

      console.log(res.data);

      setUsers(res.data.users || res.data.data || []);
    } catch (error) {
      console.log(error);
      alert("Failed to load users");
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  const blockUser = async (userid) => {
  try {
    const confirmBlock = window.confirm(
      "Are you sure you want to block this user?"
    );

    if (!confirmBlock) return;

    const res = await axios.put(
      `http://localhost:8000/api/user/blockuser/${userid}`
    );

    alert(res.data.message);

    getWorkers();
  } catch (err) {
    console.log(err);
    alert("Failed to block user");
  }
};


const logout = () => {
  localStorage.clear();
  window.location.href = "/";
};
  return (
    <div className="container mt-5">
      <div className="card shadow">
        <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
  <h3 className="mb-0">View Users</h3>

  <div>
    <Link to="/adminhome">
      <button className="btn btn-light me-2">
        🏠 Home
      </button>
    </Link>

    <button
      className="btn btn-danger"
      onClick={logout}
    >
      🚪 Logout
    </button>
  </div>
</div>
          
        <div className="card-body">
          <table className="table table-bordered table-striped">
            <thead>
              <tr>
                <th>#</th>
                <th>Image</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {users.length > 0 ? (
                users.map((user, index) => (
                  <tr key={user._id}>
                    <td>{index + 1}</td>

                    <td>
  {user.image ? (
    <img
      src={`http://localhost:8000/uploads/${user.image}`}
      alt={user.name}
      width="60"
      height="60"
      className="rounded"
      onError={(e) => {
        e.target.src =
          "https://via.placeholder.com/60?text=No+Image";
      }}
    />
  ) : (
    "No Image"
  )}
</td>

                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.phone}</td>
                    <td>{user.address}</td>
                     <td>
  {user.isBlocked ? (
    <button
      className="btn btn-secondary"
      disabled
    >
      Blocked
    </button>
  ) : (
    <button
      className="btn btn-danger"
      onClick={() => blockUser(user._id)}
    >
      Block
    </button>
  )}
</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center">
                    No Users Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ViewUser;