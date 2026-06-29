import React,{useState} from 'react'

export const CounterClock2 = () => {
    const[count,setcount]=useState(0);
  return (
    <div style={{textAlign:"center",marginTop:"50px", background:"purple"}}>
        <h1 >Counter Clock</h1>
        <h2>{count}</h2>
        <button onClick={()=> setcount(count-1)} style={{color:"white", background:"black", padding:"10px"}}>Decreaseee</button><br></br>
        <button onClick={()=> setcount(count+1)} style={{color:"white", background:"black" , padding:"5px"}}>Increaseee</button><br></br>
        <button onClick={()=> setcount(0)} style={{color:"white", background:"black", padding:"3 px"}}>Resettt</button>
    </div>
  )
}
