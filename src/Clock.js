import React from 'react'

export const Clock = () => {
    let n=0;
    function plus(){
       n++;
       document.getElementById("res").innerText=n;
    };
    function minus(){
        n--;
        document.getElementById("res").innerText=n;
    }
  return (
    <div>
        <button onClick={plus}>+</button>
        <button onClick={minus}>-</button>
        <h1 id='res'>{n}</h1>
    </div>
  );
}
