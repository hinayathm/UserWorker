import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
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
function WorkerHome() {
  const [profile, setProfile] = useState(null);
  const [applications, setApplications] = useState([]);

  const workerid = localStorage.getItem("workerlid");

  // ================= WORKER PROFILE =================

  const getProfile = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8000/api/worker/workerProfile/${workerid}`
      );

      setProfile(res.data.worker);
    } catch (err) {
      console.log(err);
    }
  };

  // ================= GET APPLICATIONS =================

  const getApplications = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8000/api/application/workerwork/${workerid}`
      );

      setApplications(res.data.applications || []);
    } catch (err) {
      console.log(err);
      setApplications([]);
    }
  };

  // ================= ACCEPT APPLICATION =================

  const acceptApplication = async (applicationid) => {
    try {
      const confirmAccept = window.confirm(
        "Do you want to accept this work?"
      );

      if (!confirmAccept) return;

      const res = await axios.put(
        `http://localhost:8000/api/application/acceptapplication/${applicationid}`
      );

      alert(res.data.message);
      getApplications();
    } catch (err) {
      console.log(err);
      alert("Failed to accept application");
    }
  };

  // ================= REJECT APPLICATION =================

  const rejectApplication = async (applicationid) => {
    try {
      const confirmReject = window.confirm(
        "Do you want to reject this work?"
      );

      if (!confirmReject) return;

      const res = await axios.put(
        `http://localhost:8000/api/application/rejectapplication/${applicationid}`
      );

      alert(res.data.message);
      getApplications();
    } catch (err) {
      console.log(err);
      alert("Failed to reject application");
    }
  };

  useEffect(() => {
    if (workerid) {
      getProfile();
      getApplications();
    }
  }, [workerid]);

  const logout = () => {
  localStorage.removeItem("workerid");
  window.location.href = "/";
};

  return (
    <div className="container mt-5">

       <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
    <Container>
      <Navbar.Brand href="/workerhome">
       Home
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
            to="/workerprofile"
            className="nav-link"
          >
            My Profile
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
      {/* Profile Card */}
      <div className="card p-4 shadow mb-4">

        
        <div className="d-flex align-items-center gap-4">
          <div>
            <h2>Welcome {profile?.name}</h2>
            <p>{profile?.email}</p>

            <Link to="/workerprofile">
              <Button variant="primary">
                Worker Profile
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Applications */}
      <Row>
        {applications.length > 0 ? (
          applications.map((app) => (
            <Col md={4} key={app._id} className="mb-4">
              <Card className="shadow h-100">
                <Card.Body>
                  <Card.Title>{app.userid?.name}</Card.Title>

                  <Card.Text>
                    <strong>Email:</strong> {app.userid?.email}
                  </Card.Text>

                  <Card.Text>
                    <strong>Phone:</strong> {app.userid?.phone}
                  </Card.Text>

                  <Card.Text>
                    <strong>Place:</strong> {app.place}
                  </Card.Text>

                  <Card.Text>
                    <strong>Description:</strong> {app.description}
                  </Card.Text>

                  <Card.Text>
                    <strong>Date:</strong> {app.date}
                  </Card.Text>

                  <Card.Text>
                    <strong>Time:</strong> {app.time}
                  </Card.Text>

                  <Card.Text>
                    <strong>Status:</strong>{" "}
                    <span
                      className={
                        app.status === "pending"
                          ? "text-warning fw-bold"
                          : app.status === "accepted"
                          ? "text-success fw-bold"
                          : app.status === "completed"
                          ? "text-primary fw-bold"
                          : app.status === "cancelled"
                          ? "text-danger fw-bold"
                          : app.status === "rejected"
                          ? "text-secondary fw-bold"
                          : ""
                      }
                    >
                      {app.status}
                    </span>
                  </Card.Text>

                  {/* BUTTONS */}

                  {app.status === "accepted" ? (
                    <Button
                      variant="success"
                      disabled
                      className="w-100"
                    >
                      Accepted
                    </Button>
                  ) : app.status === "completed" ? (
                    <Button
                      variant="primary"
                      disabled
                      className="w-100"
                    >
                      Completed
                    </Button>
                  ) : app.status === "cancelled" ? (
                    <Button
                      variant="danger"
                      disabled
                      className="w-100"
                    >
                      Cancelled
                    </Button>
                  ) : app.status === "rejected" ? (
                    <Button
                      variant="secondary"
                      disabled
                      className="w-100"
                    >
                      Rejected
                    </Button>
                  ) : (
                    <div className="d-flex gap-2">
                      <Button
                        variant="success"
                        className="w-50"
                        onClick={() =>
                          acceptApplication(app._id)
                        }
                      >
                        Accept
                      </Button>

                      <Button
                        variant="danger"
                        className="w-50"
                        onClick={() =>
                          rejectApplication(app._id)
                        }
                      >
                        Reject
                      </Button>
                    </div>
                  )}
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <Col>
            <h5 className="text-center text-muted">
              No Applications Found
            </h5>
          </Col>
        )}
      </Row>
    </div>
  );
}

export default WorkerHome;