import React,{useState,useEffect} from "react";

function Timer({timeUp}){

const [time,setTime] = useState(120);

useEffect(()=>{

if(time===0){
timeUp();
return;
}

const interval = setInterval(()=>{
setTime(t=>t-1);
},1000);

return ()=>clearInterval(interval);

},[time,timeUp]);

return(
<div className="timer">
Time Left : {time}s
</div>
);

}

export default Timer;