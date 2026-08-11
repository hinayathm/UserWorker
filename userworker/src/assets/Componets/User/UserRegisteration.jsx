import React, { useState } from "react";
import axios from "axios";

function UserRegistertion() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    address: "",
    role: "user",
    profileImage: null,
  });
  const [worker,setworker] =useState();

  const [errors, setErrors] = useState({});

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

  // Handle File Change
  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      profileImage: e.target.files[0],
    });

    setErrors({
      ...errors,
      profileImage: "",
    });
  };

  // Validation Function
  const validateForm = () => {

    let newErrors = {};

    // Name Validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    // Email Validation
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = "Invalid email address";
    }

    // Phone Validation
    if (!formData.phone) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone number must be 10 digits";
    }

    // Password Validation
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    // Address Validation
    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    // Image Validation
    if (!formData.profileImage) {
      newErrors.profileImage = "Profile image is required";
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

    const data = new FormData();

    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("phone", formData.phone);
    data.append("password", formData.password);
    data.append("address", formData.address);
    data.append("role", formData.role);
    data.append("profileImage", formData.profileImage);

    try {

      const res = await axios.post(
        "http://localhost:8000/api/user/register",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log(res.data);

      alert("Registration Successful");

      // Clear Form
      setFormData({
        name: "",
        email: "",
        phone: "",
        password: "",
        address: "",
        role: "user",
        profileImage: null,
      });

      setErrors({});

    } catch (error) {
      console.log(error);
      alert("Error in Registration");
    }
  };

  return (
    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2 className="text-center mb-4">
          User Registration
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
          <small className="text-danger">
            {errors.name}
          </small>

          {/* Email */}
          <input
            type="email"
            name="email"
            value={formData.email}
            placeholder="Enter Email"
            className="form-control mt-3"
            onChange={handleChange}
          />
          <small className="text-danger">
            {errors.email}
          </small>

          {/* Phone */}
          <input
            type="text"
            name="phone"
            value={formData.phone}
            placeholder="Enter Phone Number"
            className="form-control mt-3"
            onChange={handleChange}
          />
          <small className="text-danger">
            {errors.phone}
          </small>

          {/* Password */}
          <input
            type="password"
            name="password"
            value={formData.password}
            placeholder="Enter Password"
            className="form-control mt-3"
            onChange={handleChange}
          />
          <small className="text-danger">
            {errors.password}
          </small>

          {/* Address */}
          <textarea
            name="address"
            value={formData.address}
            placeholder="Enter Address"
            className="form-control mt-3"
            onChange={handleChange}
          ></textarea>
          <small className="text-danger">
            {errors.address}
          </small>

          {/* Role */}
          <select
            name="role"
            value={formData.role}
            className="form-control mt-3"
            onChange={handleChange}
          >
            <option value="user">User</option>
            <option value="worker">Worker</option>
          </select>

          {/* Image */}
          <input
            type="file"
            name="profileImage"
            className="form-control mt-3"
            onChange={handleFileChange}
          />
          <small className="text-danger">
            {errors.profileImage}
          </small>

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

export default UserRegistertion;