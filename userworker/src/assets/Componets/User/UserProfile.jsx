import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link  } from "react-router-dom";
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

function UserProfile() {

  const [profile, setProfile] = useState(null);

  const userid = localStorage.getItem("userid");

  const getProfile = async () => {

    try {

      const res = await axios.get(
        `http://localhost:8000/api/user/userProfile/${userid}`
      );

      console.log(res.data);

      setProfile(res.data.user);

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {

    if (userid) {
      getProfile();
    }

  }, []);

  if (!profile) {
    return <h3>Loading...</h3>;
  }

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
        User Profile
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

        

        <Button
          variant="outline-light"
          onClick={logout}
        >
          Logout
        </Button>
      </Navbar.Collapse>
    </Container>
  </Navbar>

        <div className="text-center">

          <img
            src={`http://localhost:8000/${profile.profileImage}`}
            alt="profile"
            width="150"
            height="150"
            style={{
              borderRadius: "50%",
            }}
          />

          <h2 className="mt-3">
            {profile.name}
          </h2>

        </div>

        <hr />

        <h5>Email : {profile.email}</h5>

        <h5>Phone : {profile.phone}</h5>

        <h5>Address : {profile.address}</h5>
        <Link to="/userprofileupdate">
          <Button>Edit</Button>
        </Link>

      

      </div>
    </div>
  );
}

export default UserProfile;