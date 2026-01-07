import react,{useState,useEffect} from 'react';

function EffectHook(){
    const [count,setCount]=useState(0);
    const [total,setTotal]=useState(1);

   function Counter(){
        setCount(count+1);
     
   }

   function HandleClick(){
        setTotal(total+1);
   }


    //variation:1 
    //runs on every render

    // useEffect(()=>{
    //     alert("Run on every render");
    // })

    //variation:2
    // Which runs on only first render because just adding empty dependency

    // useEffect(()=>{
    //     alert("Run on first render only");
    // },[])

    //variation: 3
    // custom

    // useEffect(()=>{
    //     alert("Render when count will update")
    // },[count])

    //variation: 4
    //multiple dependency

    // useEffect(()=>{
    //     alert("I will render when Count or total will update")

    // },[count,total])

     //variation: 5
    //Added a cleanup function

    useEffect(()=>{
        
    })


    return(
        <>
            <h1>Counter App</h1>
            <button onClick={Counter}>Update</button>
            <h1>Time:- {count}</h1>
         
            <button onClick={HandleClick}>Total</button>
            <h1>Final:- {total}</h1>
        </>
    )
}

export default EffectHook;