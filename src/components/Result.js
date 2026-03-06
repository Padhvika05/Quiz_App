import React from "react";

function Result({score}){

return(

<div className="center-screen">

<h1>Quiz Completed 🎉</h1>

<h2>Your Score : {score}</h2>

<button onClick={()=>window.location.reload()}>
Restart
</button>

</div>

);

}

export default Result;