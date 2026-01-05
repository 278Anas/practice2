function User({displayAlert,name}){
    
    return(
        <>
        
        <button onClick={()=>displayAlert(name)}>Alert</button>
        </>

    )
}export default User;