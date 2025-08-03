import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./UpdateStudentDetails.css";
import { updateStudentDetails } from "../services/StudentServices.js";


function UpdateStudent() {
  const location = useLocation();
  const { student } = location.state;
  const navigator = useNavigate();

  const [formData, setFormData] = useState({
    phoneNo: student.phoneNo || "",
    emailId: student.emailId || "",
    address: student.address || "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    updateStudentDetails(student.emailId, formData)
      .then(() => {
        console.log("Updated successfully");
        navigator("/dashboard");
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="update-container">
      <h2>Update Student Info</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Phone No</label>
          <input
            name="phoneNo"
            value={formData.phoneNo}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Email ID</label>
          <input
            name="emailId"
            value={formData.emailId}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Address</label>
          <input
            name="address"
            value={formData.address}
            onChange={handleChange}
          />
        </div>
        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
}

export default UpdateStudent;
