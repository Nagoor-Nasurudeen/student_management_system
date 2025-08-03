import React, { useEffect, useState } from "react";
import { fetchStudentByEmailId } from "../services/StudentServices.js";

import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [student, setStudent] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    // Replace with the actual email from login or localStorage
    const emailId = localStorage.getItem("emailId");

    fetchStudentByEmailId() //requires mapping with emailid in the backend
      .then((res) => setStudent(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleUpdate = () => {
    navigate("/update", { state: { student } });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student Dashboard</h2>
      <table className="table-student" border="1" cellPadding="10">
        <tbody>
          <tr>
            <td>Name</td>
            <td>{student.username}</td>
          </tr>
          <tr>
            <td>Reg No</td>
            <td>{student.regNo}</td>
          </tr>
          <tr>
            <td>DOB</td>
            <td>{student.dob}</td>
          </tr>
          <tr>
            <td>Dept</td>
            <td>{student.dept}</td>
          </tr>
          <tr>
            <td>Year of Study</td>
            <td>{student.yearOfStudy}</td>
          </tr>
          <tr>
            <td>Phone</td>
            <td>{student.phoneNo}</td>
          </tr>
          <tr>
            <td>Email</td>
            <td>{student.emailId}</td>
          </tr>
          <tr>
            <td>Adhaar</td>
            <td>{student.adhaarNo}</td>
          </tr>
          <tr>
            <td>Address</td>
            <td>{student.address}</td>
          </tr>
        </tbody>
      </table>

      <button onClick={handleUpdate} style={{ marginTop: "20px" }}>
        Update Details
      </button>
    </div>
  );
}

export default Dashboard;
