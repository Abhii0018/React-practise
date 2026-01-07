import react,{useState} from 'react';

function Counter(){
    const [time,setTime]=useState(0);
    function  incre(){

        setTime(time+1);
    }

    function  decre(){

        setTime(time-1);
    }

    return(
        <>

        <h1 >value={time}</h1>
        <button onClick={incre}>
            Add
        </button>

        <button onClick={decre}>
            Sub
        </button>
        
        

        </>
    )
}

export default Counter;