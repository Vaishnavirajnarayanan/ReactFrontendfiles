import React, { useState } from "react";

export const Taskpage = () => {

    const [task, settask] = useState("");
    const [name, setname] = useState("");
    const [duedate, setdue] = useState("");
    const [tasks, setTasks] = useState([]);

    function handleClick() {
        fetch("http://localhost:7070/loginadd", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                task: task,
                name: name,
                duedate: duedate
            })
        })
        .then((res) => res.json())
        .then((data) => {
            alert("Task Added Successfully");
            settask("");
            setname("");
            setdue("");
        })
    }

    function handleClick2() {

        fetch("http://localhost:7070/login")
            .then((res) => res.json())
            .then((data) => {setTasks(data);
            });
    }

    return (
        <div>
            <h1>TASK PAGE</h1>
            <input
                type="text"
                value={task}
                onChange={(e) => settask(e.target.value)}
                placeholder="Task"
            />
            <br /><br />
            <input
                type="text"
                value={name}
                onChange={(e) => setname(e.target.value)}
                placeholder="Name"
            />
            <br /><br />
            <input
                type="date"
                value={duedate}
                onChange={(e) => setdue(e.target.value)}
            />
            <br /><br />
            <button onClick={handleClick}>ADD TASK</button>
            <button onClick={handleClick2}>DISPLAY TASK</button>
            <br /><br />
            <ol>
            {tasks.map((t,index)=>(
               <li key={index}>
                  {t.task}-{t.name} -{t.duedate}
               </li>
            ))}
            </ol>
        </div>
    );
};