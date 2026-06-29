import React, {useState,useEffect} from 'react'

export const Effecthook = () => {
    const[message,setMessage]=useState("Loading.....");
    useEffect(()=>{
        const timer=setTimeout(()=>{
            setMessage("Hello, this is useEffect in action!");
        },4000);
        return() =>clearTimeout(timer); //wait fr 4seconds
    },[message]);
  return (
    <div style={{textAlign:"center",marginTop:"100px",color:"pink",background:"black"}}>
        <h1>{message}</h1>
    </div>
  )
}
