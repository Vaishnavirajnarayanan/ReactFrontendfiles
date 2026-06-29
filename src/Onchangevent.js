// import React from 'react'

// export const Onchangevent = () => {
//     const handlechange=(e)=>{
//         document.getElementById("res").innerText=e.target.value;
//     }

//   return (
//     <div>
//         <input
//         type='text'
//         onChange={handlechange}/>
//         <h1 id='res'></h1>
//     </div>
//   )
// }

import React, { useState } from 'react';

export const Onchangevent = () => {
      const [text, setText] = useState("");
    return (
        <div>
            <input type="text"
            value={text}
            onChange={(e) => setText(e.target.value)} />
            <h1>{text}</h1>
        </div>
    );
};