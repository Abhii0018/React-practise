import React,{useState,createContext} from 'react';
import ChildA from './component/childA.jsx'
// Three phase:- 1)Create Context
//         2) Provide
//         3)Consume



//step 1:- Create context
const UserContext=createContext();

// step 2:- wrap all the child inside a provider
function CreateUseContext(){

    //step 3:- pass the value
    const [user,setUser]=useState({name: "Abhishek",course:"Btech"})
    return (
        <>
            <UserContext.Provider value={user}>
                <ChildA/>
            </UserContext.Provider>
        </>
    )
}

export default CreateUseContext
export {UserContext}


//step 4:- Go to consumer consume the value