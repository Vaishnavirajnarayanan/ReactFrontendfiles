import React, { useState } from "react";
import { Link } from "react-router-dom";

export const LoginValidation2 = () => {
  const [user, setUser] = useState("");
  const [pswd, setPswd] = useState("");
  const [resultUser, setResultUser] = useState("");
  const [resultPswd, setResultPswd] = useState("");

  const name = "Vaishnavi";
  const pass = "vaish";

  const handleClick = () => {
    setResultUser(user);
    setResultPswd(pswd);

    if (user === name && pswd === pass) {
      alert("Login Successful");
    } else if (user !== name && pswd !== pass) {
      alert("Login Failed");
    } else if (user !== name) {
      alert("Invalid Username");
    } else {
      alert("Invalid Password");
    }
  };

  return (
    <div
      style={{
        backgroundColor: "lightblue",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "30px",
          textAlign: "center",
          borderRadius: "10px",
          width: "350px",
          height:"300px"
        }}
      >
        <h2>Login Page</h2>

        <label>Enter Name</label>
        <br />
        <input
          type="text"
          value={user}
          onChange={(e) => setUser(e.target.value)}
        />

        <br />
      

        <label>Enter Password</label>
        <br />
        <input
          type="password"
          value={pswd}
          onChange={(e) => setPswd(e.target.value)}
        />

        <br />

        <button onClick={handleClick}>Login</button>

        <br />

        <p>Don't have an account?</p>

        <Link to="/signup">
          <button>Sign Up</button>
        </Link>

        <br />
      </div>
    </div>
  );
};
export default LoginValidation2;