import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import {
  Button,
  Card,
  Form,
  Row,
  Col,
  Modal,
  Navbar,
  Nav,
  Container,
} from "react-bootstrap";

function UserProfileUpdate() {
  // 1. Maintain form state initialized with empty fields
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    profileImage: "",
  });
  
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); // Used to redirect after a successful update
  const userid = localStorage.getItem("userid");

  // Fetch the current user profile data
  const getProfile = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8000/api/user/userProfile/${userid}`
      );
      console.log(res.data);
      // Populate the form fields with fetched data
      setProfile(res.data.user);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userid) {
      getProfile();
    }
  }, []);

  // 2. Track changes inside input fields dynamically
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile({
      ...profile,
      [name]: value,
    });
  };

  // 3. Handle data submission to the backend API
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Swapped to a PUT request for updating user records
      const res = await axios.put(
        `http://localhost:8000/api/user/userupdate/${userid}`, 
        profile
      );
      alert("Profile updated successfully!");
      navigate("/userprofile"); // Redirect back to view profile page
    } catch (err) {
      console.log(err);
      alert("Failed to update profile.");
    }
  };

 const logout = () => {
  localStorage.removeItem("userid");
  window.location.href = "/";
};

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow">
         <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
    <Container>
      <Navbar.Brand href="/userhome">
    Profile Update
      </Navbar.Brand>

      <Navbar.Toggle aria-controls="basic-navbar-nav" />

      <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="me-auto">
          <Link
            to="/userhome"
            className="nav-link"
          >
            Home
          </Link>

          <Link
            to="/userprofile"
            className="nav-link"
          >
            My Profile
          </Link>

          <Link
            to="/viewapplication"
            className="nav-link"
          >
            My Applications
          </Link>
        </Nav>

        <Navbar.Text className="me-3 text-white">
          Welcome, {profile?.name}
        </Navbar.Text>

        <Button
          variant="outline-light"
          onClick={logout}
        >
          Logout
        </Button>
      </Navbar.Collapse>
    </Container>
  </Navbar>
        {/* Profile Header Image Display */}
        <div className="text-center">
          <img
            src={`http://localhost:8000/${profile.profileImage}`}
            alt="profile"
            width="150"
            height="150"
            style={{
              borderRadius: "50%",
              objectFit: "cover"
            }}
          />
          <h2 className="mt-3">Update Profile</h2>
        </div>

        <hr />

        {/* 4. Form Wrapper */}
        <form onSubmit={handleSubmit}>
          
          {/* Name Field */}
          <div className="mb-3">
            <label className="form-label fw-bold">Name</label>
            <input
              type="text"
              className="form-control"
              name="name"
              value={profile.name || ""}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email Field */}
          <div className="mb-3">
            <label className="form-label fw-bold">Email</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={profile.email || ""}
              disabled
              onChange={handleChange}
              required
            />
          </div>

          {/* Phone Field */}
          <div className="mb-3">
            <label className="form-label fw-bold">Phone</label>
            <input
              type="text"
              className="form-control"
              name="phone"
              value={profile.phone || ""}
              onChange={handleChange}
            />
          </div>

          {/* Address Field */}
          <div className="mb-3">
            <label className="form-label fw-bold">Address</label>
            <textarea
              className="form-control"
              name="address"
              rows="3"
              value={profile.address || ""}
              onChange={handleChange}
            />
          </div>

          {/* Action Buttons */}
          <div className="d-flex gap-2 justify-content-end mt-4">
            <Link to="/userprofile">
              <Button variant="secondary">Cancel</Button>
            </Link>
            <Button type="submit" variant="primary">
              Save Changes
            </Button>
          </div>

        </form>

      </div>
    </div>
  );
}

export default UserProfileUpdate;