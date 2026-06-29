import React,{useState} from 'react'

export const CounterClock = () => {
    const[count,setcount]=useState(0);
    function handleDecrease(){
        setcount(count-1);
    };
    function handleIncrease(){
        setcount(count+1);
    }
    function handlereset(){
        setcount(0);
    }
  return (
    <div style={{textAlign:"center",marginTop:"50px"}}>
        <h1>Counter Clock</h1>
        <h2>{count}</h2>
        <button onClick={handleDecrease}>Decrease</button>
        <button onClick={handleIncrease}>Increase</button><br></br>
        <button onClick={handlereset}>Reset</button>
    </div>
  )
}
