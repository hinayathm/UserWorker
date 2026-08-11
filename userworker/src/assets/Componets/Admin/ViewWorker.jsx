import axios from "axios";
import React, { useEffect, useState } from "react";
import { Navbar, Nav, Container, Button,Card, Row, Col, } from "react-bootstrap";
import { Link } from "react-router-dom";

function ViewWorker() {
  const [worker, setWorkers] = useState([]);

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
  useEffect(() => {
    getWorkers();
  }, []);

  

  const blockWorker = async (workerid) => {
  try {
    const confirmBlock = window.confirm(
      "Are you sure you want to block this worker?"
    );

    if (!confirmBlock) return;

    const res = await axios.put(
      `http://localhost:8000/api/worker/blockworker/${workerid}`
    );

    alert(res.data.message);

    getWorkers();
  } catch (err) {
    console.log(err);
    alert("Failed to block worker");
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
  <h3 className="mb-0">View Workers</h3>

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

        <div className="card-body">
          <table className="table table-bordered table-striped">
            <thead>
              <tr>
                <th>#</th>
                
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {worker.length > 0 ? (
                worker.map((worker, index) => (
                  <tr key={worker._id}>
                    <td>{index + 1}</td>

                    

                    <td>{worker.name}</td>
                    <td>{worker.email}</td>
                    <td>{worker.phone}</td>
                    <td>{worker.address}</td>
                    <td>
  {worker.isBlocked ? (
    <button
      className="btn btn-secondary"
      disabled
      
    >
      Blocked
    </button>
  ) : (
    <button
      className="btn btn-danger"
      onClick={() => blockWorker(worker._id)}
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
                    No worker Found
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

export default ViewWorker;