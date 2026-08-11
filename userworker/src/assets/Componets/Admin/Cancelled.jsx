import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Navbar, Nav, Container, Button,Card, Row, Col, } from "react-bootstrap";
function cancelled() {
  const [applications, setApplications] = useState([]);

    const logout = () => {
  localStorage.clear();
  window.location.href = "/";
};


  const getCancelledApplications = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8000/api/application/completedApplications"
      );

      console.log(res.data);

      setApplications(res.data.applications || []);
    } catch (error) {
      console.log(error);
      setApplications([]);
    }
  };

  useEffect(() => {
    getCancelledApplications();
  }, []);

  return (
    <div className="container mt-5">
      <div className="card shadow mb-4">
                <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
                  <h3 className="mb-0">Cancelled Applications</h3>
          
                  <div>
                    <Link to="/adminhome">
                      <Button variant="light" className="me-2">
                        🏠 Home
                      </Button>
                    </Link>
          
                    <Button
                      variant="danger"
                      onClick={logout}
                    >
                      🚪 Logout
                    </Button>
                  </div>
                </div>
              </div>

      <Row>
        {applications.length > 0 ? (
          applications.map((application) => (
            <Col md={4} className="mb-4" key={application._id}>
              <Card className="shadow h-100">
                <Card.Body>
                  <Card.Title>
                    {application.workerid?.name}
                  </Card.Title>

                  <Card.Text>
                    <strong>Worker Email:</strong>{" "}
                    {application.workerid?.email}
                  </Card.Text>

                  <Card.Text>
                    <strong>Work Type:</strong>{" "}
                    {application.workerid?.workType}
                  </Card.Text>

                  <hr />

                  <Card.Text>
                    <strong>User:</strong>{" "}
                    {application.userid?.name}
                  </Card.Text>

                  <Card.Text>
                    <strong>User Email:</strong>{" "}
                    {application.userid?.email}
                  </Card.Text>

                  <hr />

                  <Card.Text>
                    <strong>Date:</strong>{" "}
                    {application.date}
                  </Card.Text>

                  <Card.Text>
                    <strong>Time:</strong>{" "}
                    {application.time}
                  </Card.Text>

                  <Card.Text>
                    <strong>Place:</strong>{" "}
                    {application.place}
                  </Card.Text>

                  <Card.Text>
                    <strong>Description:</strong>{" "}
                    {application.description}
                  </Card.Text>

                  <Card.Text>
                    <strong>Status:</strong>{" "}
                    <span className="text-success fw-bold">
                      {application.status}
                    </span>
                  </Card.Text>

                  <Button
                    variant="success"
                    className="w-100"
                    disabled
                  >
                    Completed
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <Col>
            <h4 className="text-center text-muted">
              No cancelled Applications Found
            </h4>
          </Col>
        )}
      </Row>
    </div>
  );
}

export default cancelled;