import React from 'react'

export const LoginValidation = () => {
    const username="Vaishnavi";
    const password="vaish"
    const handleClick=()=>{
        let uname=document.getElementById("userid").value;
        let pass=document.getElementById("pid").value;
        if(username===uname && password===pass){
            alert("Login Successful")
        }else if(username!=uname && password!=pass){
            alert("Login failed")
        }
        else if(username!=uname){
            alert("Invalid username")
        }
        else{
             alert("Invalid password")
        }
    }
  return (
    <div style={{background:"violet",height: "10vh",}}>
    <div style={{textAlign:"center",marginTop:"100px"}}>
        <label >Enter Name: </label>
        <input type="text" id="userid"/>
        <br/>
         <label>Enter Password: </label>
        <input type="text" id="pid"/>
        <button id='b1' onClick={handleClick}>Login</button>
    </div>
    </div>
  )
}
