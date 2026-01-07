import React,{useState,useContext} from 'react';

import {UserContext} from '../createContext.jsx';
function ChildC(){
    const user=useContext(UserContext);
    return(
        <>
            <h1>{user.name}</h1>
            <h1>{user.course}</h1>
        </>
    )
}

export default ChildC;