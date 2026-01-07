import React,{useState,useEffect} from 'react';

function Timer(){
    const [time,setTime]=useState(0);
    
        useEffect(()=>{
            if(time>10) return;
                
            

            const intervalId=setInterval(()=>{
                setTime(prev=> prev+1);
            },1000);

           return()=> clearInterval(intervalId);
        },[time]);
    
    return (
        <>
            {/* <h1>Second: {time}</h1> */}
            <button onClick={Timer}>Second: {time}</button>

        </>
    )
}

export default Timer;