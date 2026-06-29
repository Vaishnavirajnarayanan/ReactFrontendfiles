import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginValidation2 from "./LoginValidation2";
import SignUp from "./SignUp";

function LogSignRoute() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<LoginValidation2 />} />
                <Route path="/signup" element={<SignUp />} />
            </Routes>
        </BrowserRouter>
    );
}

export default LogSignRoute;