import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Login from "./components/Login.jsx";
import Register from "./components/Register.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Dashboard from "./components/Dashboard.jsx";
import FirstTimeUpdate from "./components/FirstTimeUpdate.jsx";
import UpdateStudentDetails from "./components/UpdateStudentDetails.jsx";


const App = () => {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/update" element={<UpdateStudentDetails />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/complete-profile" element={<FirstTimeUpdate />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
};

export default App;
