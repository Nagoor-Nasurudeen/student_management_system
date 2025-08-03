import { useState } from "react";
import "./myform.css";
import { registerStudent } from "../services/StudentServices";
import { useNavigate,Link } from "react-router-dom";
function Register() {
  const [input, setInput] = useState({
    username: "",
    emailid: "",
    pass: "",
  });
  const [userNameError, setUserNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passError, setPassError] = useState("");
  const navigator = useNavigate();

  const handleInputChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setInput((values) => ({ ...values, [name]: value }));
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    if (isValidate()) {
      registerStudent(input)
        .then((response) => {
          console.log(response.data);
        })
        .catch((error) => {
          console.error(error);
        });         //from services folder api endpoint
      console.log(input.username + " " + input.emailid + " " + input.pass);

      console.log("form submitted");
      navigator("/");
    } else {
      console.log(input.username + " " + input.emailid + " " + input.pass);
      console.log("not submitted");
    }
  };
  function isValidate() {
    let emailpat = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-zA-Z]{2,}$/;
    //one or more occurence of alphanumeric with symbol @ . 2 or more occurence of alphabets
    let passpat =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\d])(?=.*[@.#$!%?&])[a-zA-Z\d@.#$!%*?&]{8,15}$/; //look ahead doesn't consume any characters so character class must included
    let validate = true;
    if (input.username === "") {
      setUserNameError("Username must not blank");
      validate = false;
    } else {
      setUserNameError("");
    }
    if (!emailpat.test(input.emailid)) {
      setEmailError("Email ID must be in the form example@domain");
      validate = false;
    } else {
      setEmailError("");
    }
    if (!passpat.test(input.pass)) {
      setPassError(
        "Password must contain atleast one character from {lowercase,uppercase,digit,@.#$!%?&} and of length between 8 to 15"
      );
      validate = false;
    } else {
      setPassError("");
    }
    return validate;
  }

  const handleReset = () => {
    setInput((input.emailid = ""), (input.pass = "")); //changing object.properties
    console.log(input.emailid + " " + input.pass);
  };

  return (
    <div className="form-container">
      <h1>Register</h1>
      <form onSubmit={handleSubmit}>
        <input
          name="username"
          type="text"
          value={input.username || ""}
          placeholder="Username"
          onChange={handleInputChange}
        />
        <input
          name="emailid"
          type="email"
          value={input.emailid || ""}
          placeholder="Email"
          onChange={handleInputChange}
        />
        <input
          name="pass"
          type="password"
          value={input.pass || ""}
          placeholder="Password"
          onChange={handleInputChange}
        />
        <button type="submit">Register</button>
        <button type="button" onClick={handleReset}>
          Reset
        </button>
      </form>
      <div className="error-message">
        {userNameError && <p className="error-message-p">{userNameError}</p>}

        {emailError && <p className="error-message-p">{emailError}</p>}
        {passError && <p className="error-message-p">{passError}</p>}
      </div>
      <p style={{ textAlign: "center", marginTop: "10px" }}>
        Already have an account?{" "}
        <Link to="/" style={{ color: "rgb(2, 132, 188)", fontWeight: "bold" }}>
          Login
        </Link>
      </p>
    </div>
  );
}

export default Register;
