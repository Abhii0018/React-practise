import React,{useState} from 'react';

function ToggleImg(){
    const [showImg, setShowImg]=useState(false);

    function handleChange(e){
        e.preventDefault;
        setShowImg(prev => !prev);
    }

    return(
        <>
                <h1>Welcome to Zoo</h1>
                <button onClick={handleChange}>{showImg ? "Hide Image":"Show Image"}</button>

                {showImg && 
                (<img src="https://images.unsplash.com/photo-1767126600994-e509dacc967c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG
                            90b3MtZmVlZHwzMnx8fGVufDB8fHx8fA%3D%3D"
                        alt="Vibe Coding"></img>)}
        </>
    )
}

export default ToggleImg;