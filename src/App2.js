import React from 'react'

export const Greeting = (props) => {
  return (
    <div>
        <h1>Hello, {props.name} </h1>
        <p>You are {props.age} years old</p>
    </div>
  );
};


// parent app
export const App2=()=>{
    return(
        <div>
            <Greeting name="vaishnavi" age={19}/>
            <Greeting name="Harini" age={50}/>
        </div>
    );
}
