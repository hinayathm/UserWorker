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
function WorkerProfile() {

  const [profile, setProfile] = useState(null);

  const workerid = localStorage.getItem("workerid");

  const getProfile = async () => {

    try {

      const res = await axios.get(
        `http://localhost:8000/api/worker/workerProfile/${workerid}`
      );

      console.log(res.data);

      setProfile(res.data.worker);

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {

    if (workerid) {
      getProfile();
    }

  }, []);

  if (!profile) {
    return <h3>Loading...</h3>;
  }

  const logout = () => {
  localStorage.removeItem("workerid");
  window.location.href = "/";
};

  return (
    <div className="container mt-5">
     <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
    <Container>
      <Navbar.Brand href="/workerprofile">
        Profile
      </Navbar.Brand>

      <Navbar.Toggle aria-controls="basic-navbar-nav" />

      <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="me-auto">
          <Link
            to="/workerhome"
            className="nav-link"
          >
            Home
          </Link>

          <Link
            to="/workerprofile"
            className="nav-link"
          >
            My Profile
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
      <div className="card p-4 shadow">

        <div className="text-center">


          <h2 className="mt-3">
            {profile.name}
          </h2>

        </div>

        <hr />

        <h5>Email : {profile.email}</h5>

        <h5>Phone : {profile.phone}</h5>

          <h5>Address : {profile.address}</h5>

        <h5>WorkType : {profile.workType}</h5>
        <Link to="/workerprofileupdate">
          <Button>Edit</Button>
        </Link>

      

      </div>
    </div>
  );
}

export default WorkerProfile;