import React, {useState} from "react";
import Difficulty from "./components/Difficulty";
import Quiz from "./components/Quiz";
import Result from "./components/Result";
import questions from "./data/questions";
import "./App.css";

function App(){

const [level,setLevel] = useState(null);
const [score,setScore] = useState(null);

if(score !== null){
return <Result score={score}/>;
}

if(!level){
return <Difficulty setLevel={setLevel}/>;
}

return (
<Quiz
questions={questions[level]}
setScore={setScore}
/>
);

}

export default App;