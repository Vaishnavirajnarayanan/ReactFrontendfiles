import React,{useState} from "react";
function Frontforbackend(){
    const [msg,setMsg]=useState("");
    const [number,setNumber]=useState(0);
    function handleClick(){
        fetch("http://localhost:8080/table/"+number)
        .then((res)=>res.text())  //unreadable text
        .then((data)=>setMsg(data));
    }
    return (
        <div style={{textAlign:"center",marginTop:"40px"}}>
            <h1>This is "REACT FRONT END"</h1>
            <input type="number" value={number} onChange={(e)=>setNumber(e.target.value)}/>
            <button onClick={handleClick}>Get Table</button>
            <pre>Message from backend: {msg}</pre>
        </div>
    );
}
export default Frontforbackend;