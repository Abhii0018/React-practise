import React,{useState,useEffect,createContext} from 'react'
import Counter from './counterApp/count.jsx'
import OnClick from './evenListner/onClick.jsx'
import ToggleImg from './imageBtn/showImg.jsx'
import EffectHook from './useEffect/useCase.jsx'
import  Timer from './useEffect/timer.jsx'
import  CreateUseContext from './contextApi/createContext.jsx'
import './App.css'

function App() {
  

  return(
    <>

    {/* <OnClick/> */}
    {/* <Counter/> */}
    {/* <ToggleImg/> */}
    {/* <EffectHook/> */}
    {/* <Timer/> */}
    <CreateUseContext/>

    </>
  )
}

export default App
