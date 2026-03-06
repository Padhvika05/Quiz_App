import React from "react";

function Difficulty({setLevel}){

return(

<div className="center-screen">

<h1 className="title">Quiz Portal</h1>

<h2>Select Difficulty</h2>

<div className="difficulty-buttons">

<button onClick={()=>setLevel("easy")}>Easy</button>

<button onClick={()=>setLevel("medium")}>Medium</button>

<button onClick={()=>setLevel("hard")}>Hard</button>

</div>

</div>

);

}

export default Difficulty;