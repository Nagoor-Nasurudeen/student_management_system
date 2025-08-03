import axios from "axios";

const REST_API_BASE_URL = "http://localhost:8080/api/students";
export const registerStudent = (student) =>
  axios.post(REST_API_BASE_URL, student);
export const loginStudent = (loginCrenditials) =>
  axios.post(REST_API_BASE_URL, loginCrenditials);

export const fetchStudentByEmailId = (emailId) =>
  axios.get(`http://localhost:8080/api/students/${emailId}`);
export const updateStudentDetails = (emailId,formData) =>
  axios.put(
    `http://localhost:8080/api/students/${emailId}/update`,
    formData
  );

export const updateFirstTime = (emailId, formData) =>
  axios.put(
    `http://localhost:8080/api/students/${emailId}/full-update`,
    formData
  );