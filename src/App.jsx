import {useState} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
export default function MyApp() {
   let [counter,setCounter]=useState(15);
    
     const addValue=()=>{
        
        console.log("value added",counter)
       
        setCounter(counter+1)
     }
      const removeValue=()=>{
        if(counter>0){
        console.log("value removed",counter)
        counter=counter-1;
        setCounter(counter)
        }
        else{
            console.log("counter cant go below 0")
        }
     }
    return (
    <>
    <h1>Project#2</h1>
    <h2>Counter value:{counter}</h2>
    <button onClick={addValue}>Add value</button>
    <br/>
    <button onClick={removeValue}>Remove value</button>
    </>
  );

}
