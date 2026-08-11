import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function WorkerRegistertion() {

  const workTypes = [
    "Plumber",
    "Electrician",
    "Carpenter",
    "Painter",
    "Welder",
    "Mechanic",
    "Cleaner",
    "Gardener",
    "AC Technician",
   
  ];
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    address: "",
    workType: "",
    role: "worker",
  });

  const [errors, setErrors] = useState({});

  const [worker,setworker] =useState();

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  // Validation Function
  const validateForm = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = "Invalid email address";
    }

    if (!formData.phone) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone number must be 10 digits";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    if (!formData.workType) {
      newErrors.workType = "Work Type is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit Function
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:8000/api/worker/register",
        formData
      );

      console.log(res.data);
      alert("Registration Successful");

      setFormData({
        name: "",
        email: "",
        phone: "",
        password: "",
        address: "",
        workType: "",
        role: "worker",
      });

      setErrors({});
      navigate("/");

    } catch (error) {
      console.log(error);
      alert("Error in Registration");
    }
  };

  return (
    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2 className="text-center mb-4">
          Worker Registration
        </h2>

        <form onSubmit={handleSubmit}>

          {/* Name */}
          <input
            type="text"
            name="name"
            value={formData.name}
            placeholder="Enter Name"
            className="form-control"
            onChange={handleChange}
          />
          <small className="text-danger">{errors.name}</small>

          {/* Email */}
          <input
            type="email"
            name="email"
            value={formData.email}
            placeholder="Enter Email"
            className="form-control mt-3"
            onChange={handleChange}
          />
          <small className="text-danger">{errors.email}</small>

          {/* Phone */}
          <input
            type="text"
            name="phone"
            value={formData.phone}
            placeholder="Enter Phone Number"
            className="form-control mt-3"
            onChange={handleChange}
          />
          <small className="text-danger">{errors.phone}</small>

          {/* Password */}
          <input
            type="password"
            name="password"
            value={formData.password}
            placeholder="Enter Password"
            className="form-control mt-3"
            onChange={handleChange}
          />
          <small className="text-danger">{errors.password}</small>

          {/* Address */}
          <textarea
            name="address"
            value={formData.address}
            placeholder="Enter Address"
            className="form-control mt-3"
            onChange={handleChange}
          ></textarea>
          <small className="text-danger">{errors.address}</small>

          {/* Work Type Dropdown */}
          <select
            name="workType"
            value={formData.workType}
            className="form-control mt-3"
            onChange={handleChange}
          >
            <option value="">Select Work Type</option>

            {workTypes.map((type, index) => (
              <option key={index} value={type}>
                {type}
              </option>
            ))}
          </select>

          <small className="text-danger">{errors.workType}</small>

          {/* Button */}

         
          <button
            type="submit"
            className="btn btn-primary w-100 mt-4"
          >
            Register
          </button>

        </form>

      </div>

    </div>
  );
}

export default WorkerRegistertion;