import { forwardRef } from "react"

const ForwardRef=(props)=>{
    return(
        <>
        <input type="text"  ref={props.ref}/>

        </>

    )
}
 export default ForwardRef;