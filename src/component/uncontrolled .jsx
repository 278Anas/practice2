import { useRef } from "react";

function Uncontrolled(){

    const userRef=useRef();
    const passwordRef=useRef();

    const handleForm=(event)=>{
        event.preventDefault();

        const user= document.querySelector("#user").value;
        const password= document.querySelector("#password").value;

        console.log(user,password);

        
        
    }

    const handleFormRef=(event)=>{
        event.preventDefault();

        const user= userRef.current.value;
        const password= userRef.current.value;

        console.log("useRef",user,password);
        
    }
    return(
<>
<h1>Uncontrolled Component</h1>
<form action="" onSubmit={handleForm} method="post">
    <input type="text" id="user" placeholder="Enter User Name" />
    <br /><br />
    <input type="password" id="password" placeholder="Password" />
    <br /><br />
    <button>Submits</button>
</form>
<hr />
<h1>Uncontrolled Component with useRef</h1>
<form action="" onSubmit={handleFormRef} method="post">
    <input type="text" ref={userRef} id="userRef" placeholder="Enter User Name" />
    <br /><br />
    <input type="password" ref={passwordRef} id="passwordRef" placeholder="Password" />
    <br /><br />
    <button>Submits</button>
</form>
</>

    )
}
export default Uncontrolled;