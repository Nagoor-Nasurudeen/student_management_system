import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { updateFirstTime } from "../services/StudentServices.js";

import "./UpdateStudentDetails.css"; // reuse the style

function FirstTimeUpdate() {
  const location = useLocation();
  const navigate = useNavigate();
  const { student } = location.state || {};

  const [formData, setFormData] = useState({
    username: student?.username || "",
    regNo: student?.regNo || "",
    dob: student?.dob || "",
    dept: student?.dept || "",
    yearOfStudy: student?.yearOfStudy || "",
    phoneNo: student?.phoneNo || "",
    emailId: student?.emailId || "",
    adhaarNo: student?.adhaarNo || "",
    address: student?.address || "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    updateFirstTime(student.emailId, formData)
      .then(() => {
        alert("Profile completed successfully!");
        navigate("/dashboard");
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="update-container">
      <h2>Complete Your Profile</h2>
      <form onSubmit={handleSubmit}>
        {[
          { name: "username", label: "Name" },
          { name: "regNo", label: "Register Number" },
          { name: "dob", label: "Date of Birth", type: "date" },
          { name: "dept", label: "Department" },
          { name: "yearOfStudy", label: "Year of Study (e.g. 2023-2025)" },
          { name: "phoneNo", label: "Phone Number" },
          { name: "emailId", label: "Email ID" },
          { name: "adhaarNo", label: "Aadhaar Number" },
          { name: "address", label: "Address" },
        ].map((field) => (
          <div key={field.name}>
            <label>{field.label}</label>
            <input
              type={field.type || "text"}
              name={field.name}
              value={formData[field.name]}
              onChange={handleChange}
              required
            />
          </div>
        ))}
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default FirstTimeUpdate;
