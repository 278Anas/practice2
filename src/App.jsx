import { useRef, useState } from 'react'
import Counter from './component/useeffect1'
import Inline from './component/styling1'
import Todo from './component/todoapp'
import "./App.css";
import Uncontrolled from './component/uncontrolled ';
import User from './component/props';
import ForwardRef from './component/forwardRef';


function App() {

  const forwardRef=useRef(null);

  const changeInput=()=>{
    forwardRef.current.value=1000;
    forwardRef.current.style.color="red";
  }

  // const displayAlert=(name)=>{
  //   alert(name);
  // }

  

  

  return (
    <>
      {/* <Counter/>
      <Inline/>
         */}

         {/* <Todo/> */}
         {/* <Uncontrolled/> */}
         {/* <h1>Passing props </h1> */}
         {/* <User displayAlert={displayAlert} name="Anas"/>
          <User displayAlert={displayAlert} name="ALi"/>
           <User displayAlert={displayAlert} name="Ahamd"/>
            <User displayAlert={displayAlert} name="Ahmar"/> */}

            <h1>Forward Ref</h1>
            <ForwardRef ref={forwardRef}/>
            <button onClick={changeInput}>Change</button>
    </>
  )
}

export default App
