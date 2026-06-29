import React from 'react'
import {BrowserRouter,Routes,Route,Link} from "react-router-dom";
function Routing(){
    return(
        <BrowserRouter>
        <div style={{textAlign:"center",marginTop:"40px"}}>
            <h1>Simmple Routing Demo</h1>

        </div>
        <nav>
            <Link to="/">Home</Link> |{" "}
            <Link to="/about">about</Link> |{" "}
            <Link to="/contact">contact</Link> |{" "}
        </nav>
        <Routes>
            <Route path="/" element={<h2>Home Page</h2>}/>
            <Route path="/about" element={<h2>About Page</h2>}/>
            <Route path="/contact" element={<h2>Contact Page</h2>}/>
        </Routes>
        </BrowserRouter>
    )
}
export default Routing;