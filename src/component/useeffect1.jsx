import { useEffect, useState } from "react";

function Counter() {


    const [count,setCount]=useState(0);


  const handleCounter = () => {
    console.log("call only " ,count);
  };

  useEffect(()=>{
    handleCounter();

  },[]);

  

  return (
    <div>
      <h2>{count}</h2>
      
      <button onClick={()=>setCount(count+1)}>counter: {count}</button>
    </div>
  );
}
export default Counter;
