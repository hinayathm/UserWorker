import axios from "axios";
import React, {
  useEffect,
  useState,
} from "react";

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

function UserHome() {

  const [profile, setProfile] =
    useState(null);

  const [workers, setWorkers] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [show, setShow] =
    useState(false);

  const [applicationData,
    setApplicationData] = useState({
      workerId: "",
      place: "",
      Description: "",
      date:
        new Date()
          .toISOString()
          .split("T")[0],

      time:
        new Date()
          .toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
    });
    const [errors, setErrors] = useState({});

  const userid =
    localStorage.getItem("userid");


// ==========================================
// GET USER PROFILE
// ==========================================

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


// ==========================================
// GET WORKERS
// ==========================================

  const getWorkers = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8000/api/worker/allworker"
      );

      setWorkers(res.data.workers);

    } catch (err) {

      console.log(err);

    }
  };


// ==========================================
// USE EFFECT
// ==========================================

  useEffect(() => {

    if (userid) {
      getProfile();
    }

    getWorkers();

  }, []);


// ==========================================
// SEARCH FILTER
// ==========================================

  const filteredWorkers =
    workers.filter(
      (worker) =>
        worker.workType
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||

        worker.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );


// ==========================================
// OPEN MODAL
// ==========================================

  const handleShow = (workerId) => {

    setApplicationData({
      workerId,
      place: "",

      Description:"",

      date:
        new Date()
          .toISOString()
          .split("T")[0],

      time:
        new Date()
          .toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
    });

    setShow(true);
  };


// ==========================================
// CLOSE MODAL
// ==========================================

  const handleClose = () => {
    setShow(false);
  };


// ==========================================
// HANDLE CHANGE
// ==========================================

 const handleChange = (e) => {

  const { name, value } = e.target;

  setApplicationData({
    ...applicationData,
    [name]: value,
  });

  setErrors({
    ...errors,
    [name]: "",
  });
};


// ==========================================
// SUBMIT APPLICATION
// ==========================================

  const handleSubmit = async () => {

  if (!userid) {
    alert("Please login first.");
    return;
  }

  if (!validateForm()) {
    return;
  }

  try {

    const res = await axios.post(
      "http://localhost:8000/api/application/createapplication",
      {
        ...applicationData,
        userid,
      }
    );

    alert(res.data.message || "Application Submitted Successfully");

    handleClose();

  } catch (err) {

    console.log(err);

    alert(
      err.response?.data?.message ||
      "Failed to submit application."
    );
  }
};

// ==========================================
// VALIDATION
// ==========================================

const validateForm = () => {
  let newErrors = {};

  if (!applicationData.workerId) {
    newErrors.workerId = "Invalid worker.";
  }

  if (!applicationData.place.trim()) {
    newErrors.place = "Place is required.";
  }

  if (applicationData.place.trim().length < 3) {
    newErrors.place = "Place must contain at least 3 characters.";
  }

  if (!applicationData.Description.trim()) {
    newErrors.Description = "Description is required.";
  }

  if (applicationData.Description.trim().length < 10) {
    newErrors.Description =
      "Description must contain at least 10 characters.";
  }

  if (!applicationData.date) {
    newErrors.date = "Date is required.";
  } else {
    const today = new Date().toISOString().split("T")[0];

    if (applicationData.date < today) {
      newErrors.date =
        "Past dates are not allowed.";
    }
  }

  if (!applicationData.time) {
    newErrors.time = "Time is required.";
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};


const logout = () => {
  localStorage.removeItem("userid");
  window.location.href = "/";
};

  return (

    <div className="container mt-5">

      <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
    <Container>
      <Navbar.Brand href="/userhome">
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

      <div className="card p-4 shadow mb-5">

        <div className="d-flex align-items-center justify-content-between flex-wrap gap-4">

          <div className="d-flex align-items-center gap-4">

            <img
              src={`http://localhost:8000/${profile?.profileImage}`}
              alt="profile"
              width="100"
              height="100"
              style={{
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />

            <div>

              <h2>
                Welcome {profile?.name}
              </h2>

              <p>{profile?.email}</p>

            

            </div>
          </div>
   

        </div>
      </div>


      {/* SEARCH */}

      <div className="mb-4">

        <Form.Control
          type="text"
          placeholder="Search workers..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>


      {/* WORKERS */}

      <Row>

        {filteredWorkers.length > 0 ? (

          filteredWorkers.map((worker) => (

            <Col
              md={4}
              className="mb-4"
              key={worker._id}
            >

              <Card className="shadow h-100">

                <Card.Body>

                  <Card.Title>
                    {worker.name}
                  </Card.Title>

                  <Card.Text>
                    <strong>Work:</strong>
                    {" "}
                    {worker.workType}
                  </Card.Text>

                  <Card.Text>
                    <strong>Email:</strong>
                    {" "}
                    {worker.email}
                  </Card.Text>

                  <Card.Text>
                    <strong>Phone:</strong>
                    {" "}
                    {worker.phone}
                  </Card.Text>

                  <Button
                    variant="dark"
                    onClick={() =>
                      handleShow(worker._id)
                    }
                  >
                    Apply Now
                  </Button>

                </Card.Body>

              </Card>

            </Col>

          ))

        ) : (

          <h5 className="text-center">
            No Workers Found
          </h5>

        )}

      </Row>


      {/* MODAL */}

      <Modal
        show={show}
        onHide={handleClose}
        centered
      >

        <Modal.Header closeButton>

          <Modal.Title>
            Apply Worker
          </Modal.Title>

        </Modal.Header>

        <Modal.Body>

          <Form>

            <Form.Group className="mb-3">

              <Form.Label>
                Place
              </Form.Label>

              <Form.Control
  type="text"
  placeholder="Enter place"
  name="place"
  value={applicationData.place}
  onChange={handleChange}
  isInvalid={!!errors.place}
/>

<Form.Control.Feedback type="invalid">
  {errors.place}
</Form.Control.Feedback>

            </Form.Group>

             <Form.Group className="mb-3">

              <Form.Label>
                Description
              </Form.Label>

              <Form.Control
  type="text"
  placeholder="Enter Description"
  name="Description"
  value={applicationData.Description}
  onChange={handleChange}
  isInvalid={!!errors.Description}
/>

<Form.Control.Feedback type="invalid">
  {errors.Description}
</Form.Control.Feedback>

            </Form.Group>
            

            


            <Form.Group className="mb-3">

              <Form.Label>
                Date
              </Form.Label>

             <Form.Control
  type="date"
  name="date"
  value={applicationData.date}
  onChange={handleChange}
  isInvalid={!!errors.date}
/>

<Form.Control.Feedback type="invalid">
  {errors.date}
</Form.Control.Feedback>

            </Form.Group>

            


            <Form.Group className="mb-3">

              <Form.Label>
                Time
              </Form.Label>

            <Form.Control
  type="time"
  name="time"
  value={applicationData.time}
  onChange={handleChange}
  isInvalid={!!errors.time}
/>

<Form.Control.Feedback type="invalid">
  {errors.time}
</Form.Control.Feedback>

            </Form.Group>

          </Form>

        </Modal.Body>


        <Modal.Footer>

          <Button
            variant="secondary"
            onClick={handleClose}
          >
            Close
          </Button>

          <Button
            variant="primary"
            onClick={handleSubmit}
          >
            Submit Application
          </Button>

        </Modal.Footer>

      </Modal>

    </div>
  );
}

export default UserHome;