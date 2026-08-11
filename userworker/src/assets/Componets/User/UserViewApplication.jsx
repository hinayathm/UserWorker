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

function UserViewApplication() {
  const [profile, setProfile] = useState(null);
  const [workers, setWorkers] = useState([]);
  const [search, setSearch] = useState("");

  const userid = localStorage.getItem("userid");

  // ================= USER PROFILE =================

  const getProfile = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8000/api/user/userProfile/${userid}`
      );

      setProfile(res.data.user);
    } catch (err) {
      console.log(err);
    }
  };

  // ================= USER APPLICATIONS =================

  const getWorkersApplication = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8000/api/application/userapplication/${userid}`
      );

      setWorkers(res.data.applications || []);
    } catch (err) {
      console.log(err);
      setWorkers([]);
    }
  };

  // ================= CANCEL APPLICATION =================

  const cancelApplication = async (applicationid) => {
    try {
      const confirmCancel = window.confirm(
        "Are you sure you want to cancel this application?"
      );

      if (!confirmCancel) return;

      const res = await axios.put(
        `http://localhost:8000/api/application/cancelapplication/${applicationid}`
      );

      alert(res.data.message);

      getWorkersApplication();
    } catch (err) {
      console.log(err);
      alert("Failed to cancel application");
    }
  };

  useEffect(() => {
    if (userid) {
      getProfile();
      getWorkersApplication();
    }
  }, [userid]);

  // ================= COMPLETE APPLICATION =================

const completeApplication = async (applicationid) => {
  try {
    const confirmComplete = window.confirm(
      "Are you sure you completed this work?"
    );

    if (!confirmComplete) return;

    const res = await axios.put(
      `http://localhost:8000/api/application/completeapplication/${applicationid}`
    );

    alert(res.data.message);

    getWorkersApplication();
  } catch (err) {
    console.log(err);
    alert("Failed to complete application");
  }
};

  // ================= SEARCH =================

 const filteredWorkers = workers
  .filter(
    (application) =>
      application?.workerid?.name
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      application?.workerid?.workType
        ?.toLowerCase()
        .includes(search.toLowerCase())
  )
  .sort(
    (a, b) =>
      new Date(b.createdAt) - new Date(a.createdAt)
  );



  const logout = () => {
  localStorage.removeItem("userid");
  window.location.href = "/";
};
  return (
    <div className="container mt-5">


       <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
    <Container>
      <Navbar.Brand href="/userhome">
        Application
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
      {/* PROFILE CARD */}
      <div className="card p-4 shadow mb-4">
        <div className="d-flex align-items-center gap-4 flex-wrap">
          <img
            src={
              profile?.profileImage
                ? `http://localhost:8000/${profile.profileImage}`
                : "https://via.placeholder.com/100"
            }
            alt="profile"
            width="100"
            height="100"
            style={{
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />

          <div>
            <h3>Welcome {profile?.name}</h3>
            <p>{profile?.email}</p>

            <Link to="/userprofile">
             
            </Link>
          </div>
        </div>
      </div>

      {/* SEARCH */}
      <Form className="mb-4">
        <Form.Control
          type="text"
          placeholder="Search by Worker Name or Work Type"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Form>

      {/* APPLICATIONS */}
      <Row>
        {filteredWorkers.length > 0 ? (
          filteredWorkers.map((application) => (
            <Col
              md={4}
              className="mb-4"
              key={application._id}
            >
              <Card className="shadow h-100">
                <Card.Body>
                  <Card.Title>
                    {application.workerid?.name}
                  </Card.Title>

                  <Card.Text>
                    <strong>Work Type:</strong>{" "}
                    {application.workerid?.workType}
                  </Card.Text>

                  <Card.Text>
                    <strong>Email:</strong>{" "}
                    {application.workerid?.email}
                  </Card.Text>

                  <Card.Text>
                    <strong>Phone:</strong>{" "}
                    {application.workerid?.phone}
                  </Card.Text>

                  <Card.Text>
                    <strong>Date:</strong>{" "}
                    {application.date}
                  </Card.Text>

                  <Card.Text>
                    <strong>Time:</strong>{" "}
                    {application.time}
                  </Card.Text>

                  <Card.Text>
                    <strong>Description:</strong>{" "}
                    {application.description}
                  </Card.Text>

                  <Card.Text>
                    <strong>Place:</strong>{" "}
                    {application.place}
                  </Card.Text>

                  <Card.Text>
                    <strong>Status:</strong>{" "}
                    <span
                      className={
                        application.status === "pending"
                          ? "text-warning fw-bold"
                          : application.status === "accepted"
                          ? "text-success fw-bold"
                          : application.status === "completed"
                          ? "text-primary fw-bold"
                          : application.status === "cancelled"
                          ? "text-danger fw-bold"
                          : application.status === "rejected"
                          ? "text-secondary fw-bold"
                          : ""
                      }
                    >
                      {application.status}
                    </span>
                  </Card.Text>

                 {/* BUTTONS */}

{application.status === "pending" && (
  <Button
    variant="warning"
    className="w-100"
    onClick={() => cancelApplication(application._id)}
  >
    Cancel Application
  </Button>
)}

{application.status === "accepted" && (
  <>
   

    <Button
      variant="primary"
      className="w-100"
      onClick={() =>
        completeApplication(application._id)
      }
    >
      Complete Work
    </Button>
  </>
)}

{application.status === "completed" && (
  <Button
    variant="primary"
    disabled
    className="w-100"
  >
    Completed
  </Button>
)}

{application.status === "cancelled" && (
  <Button
    variant="danger"
    disabled
    className="w-100"
  >
    Cancelled
  </Button>
)}

{application.status === "rejected" && (
  <Button
    variant="secondary"
    disabled
    className="w-100"
  >
    Rejected
  </Button>
)}
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <Col>
            <h4 className="text-center text-muted">
              No Applications Found
            </h4>
          </Col>
        )}
      </Row>
    </div>
  );
}

export default UserViewApplication;