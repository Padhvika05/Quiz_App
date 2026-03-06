import React,{useState} from "react";
import Timer from "./Timer";

function Quiz({questions,setScore}){

const [current,setCurrent] = useState(0);
const [answers,setAnswers] = useState({});

function selectOption(i){
setAnswers({...answers,[current]:i});
}

function next(){
if(current < questions.length-1){
setCurrent(current+1);
}
}

function prev(){
if(current > 0){
setCurrent(current-1);
}
}

function jump(i){
setCurrent(i);
}

function submit(){

let s = 0;

questions.forEach((q,i)=>{
if(answers[i] === q.answer){
s++;
}
});

setScore(s);
}

return(

<div className="quiz-layout">

<Timer timeUp={submit}/>

<div className="question-box">

<h2>{questions[current].question}</h2>

<div className="options">

{questions[current].options.map((opt,i)=>{

const selected = answers[current] === i;

return(

<button
key={i}
className={`option-btn ${selected ? "selected" : ""}`}
onClick={()=>selectOption(i)}
>

{String.fromCharCode(65+i)} : {opt}

</button>

);

})}

</div>

<div className="nav-buttons">

<button onClick={prev}>Previous</button>

<button onClick={next}>Next</button>

<button className="submit" onClick={submit}>Submit</button>

</div>

</div>


<div className="side-panel">

<h3>Questions</h3>

<div className="numbers">

{questions.map((q,i)=>{

const answered = answers[i] !== undefined;

return(

<button
key={i}
className={`num ${answered ? "answered" : ""}`}
onClick={()=>jump(i)}
>
{i+1}
</button>

);

})}

</div>

</div>

</div>

);

}

export default Quiz;