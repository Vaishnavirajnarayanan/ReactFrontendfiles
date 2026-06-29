import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Frontendtest = () => {
    const [name, setname] = useState("");
    const [pass, setpass] = useState("");
    const navigate = useNavigate();
    const myname = "mybatch";
    const mypass = "happy@123";
    function handleClick() {
        if (name === myname && pass === mypass) {
            alert("Login Successful");
            navigate("/task");
        } else {

            alert("Login Failed");
        }
    }

    return (
        <div>
            <h1>LOGIN PAGE</h1>
            <input
                type="text"
                placeholder="Enter username"
                value={name}
                onChange={(e) => setname(e.target.value)}/>
            <br /><br />

            <input
                type="password"
                placeholder="Enter password"
                value={pass}
                onChange={(e) => setpass(e.target.value)}/>
            <br /><br />
            <button onClick={handleClick}>LOGIN</button>
        </div>
    );
}   