import { useState } from "react";
import img from "../component/img.jpg";

function Inline() {
  const [cardStyle,setCardStyle]=useState(
    {
    border: "1px solid  #e9dbdbff",
    margin:'10px',
    width: "200px",
    boxShadow: "1px 2px 3px 0px #bdb0b0ff",
  })

  const[textColor,setTextColor]=useState('black');
  const [display,setDisplay]=useState('true');

    const updateTheme=(bgColor,textColor)=>{        
        setCardStyle({...cardStyle,backgroundColor:bgColor})
        setTextColor(textColor);
    }


  return (
    <>

    <button onClick={()=>updateTheme('gray','red')}>Update Theme</button>
    <button onClick={()=>updateTheme('white','black')}>Default Theme</button>
    <button onClick={()=>setDisplay(!display)}>Toggle Grid</button>
    <div style={{display: display?'flex':'block', flexWrap:'wrap'}}>
      <div style={ cardStyle }>
        <img style={{ width: "200px" }} src={img} alt="" />
        <div style={{padding:'5px',color:textColor}}>
          <h3>Name: Anas</h3>
          <h3>Web Developer</h3>
        </div>
      </div>
      <div style={ cardStyle }>
        <img style={{ width: "200px" }} src={img} alt="" />
        <div style={{padding:'5px',color:textColor}}>
          <h3>Name: Anas</h3>
          <h3>Web Developer</h3>
        </div>
      </div>
      <div style={ cardStyle }>
        <img style={{ width: "200px" }} src={img} alt="" />
        <div style={{padding:'5px',color:textColor}}>
          <h3>Name: Anas</h3>
          <h3>Web Developer</h3>
        </div>
      </div>
      <div style={ cardStyle }>
        <img style={{ width: "200px" }} src={img} alt="" />
        <div style={{padding:'5px',color:textColor}}>
          <h3>Name: Anas</h3>
          <h3>Web Developer</h3>
        </div>
      </div>
      <div style={ cardStyle }>
        <img style={{ width: "200px" }} src={img} alt="" />
        <div style={{padding:'5px',color:textColor}}>
          <h3>Name: Anas</h3>
          <h3>Web Developer</h3>
        </div>
      </div>
      <div style={ cardStyle }>
        <img style={{ width: "200px" }} src={img} alt="" />
        <div style={{padding:'5px',color:textColor}}>
          <h3>Name: Anas</h3>
          <h3>Web Developer</h3>
        </div>
      </div>
      <div style={ cardStyle }>
        <img style={{ width: "200px" }} src={img} alt="" />
        <div style={{padding:'5px',color:textColor}}>
          <h3>Name: Anas</h3>
          <h3>Web Developer</h3>
        </div>
      </div>
      <div style={ cardStyle }>
        <img style={{ width: "200px" }} src={img} alt="" />
        <div style={{padding:'5px',color:textColor}}>
          <h3>Name: Anas</h3>
          <h3>Web Developer</h3>
        </div>
      </div>
      <div style={ cardStyle }>
        <img style={{ width: "200px" }} src={img} alt="" />
        <div style={{padding:'5px',color:textColor}}>
          <h3>Name: Anas</h3>
          <h3>Web Developer</h3>
        </div>
      </div>
      <div style={ cardStyle }>
        <img style={{ width: "200px" }} src={img} alt="" />
        <div style={{padding:'5px',color:textColor}}>
          <h3>Name: Anas</h3>
          <h3>Web Developer</h3>
        </div>
      </div>
      <div style={ cardStyle }>
        <img style={{ width: "200px" }} src={img} alt="" />
        <div style={{padding:'5px',color:textColor}}>
          <h3>Name: Anas</h3>
          <h3>Web Developer</h3>
        </div>
      </div>
      <div style={ cardStyle }>
        <img style={{ width: "200px" }} src={img} alt="" />
        <div style={{padding:'5px',color:textColor}}>
          <h3>Name: Anas</h3>
          <h3>Web Developer</h3>
        </div>
      </div>
      <div style={ cardStyle }>
        <img style={{ width: "200px" }} src={img} alt="" />
        <div style={{padding:'5px',color:textColor}}>
          <h3>Name: Anas</h3>
          <h3>Web Developer</h3>
        </div>
      </div>
      <div style={ cardStyle }>
        <img style={{ width: "200px" }} src={img} alt="" />
        <div style={{padding:'5px',color:textColor}}>
          <h3>Name: Anas</h3>
          <h3>Web Developer</h3>
        </div>
      </div>
      <div style={ cardStyle }>
        <img style={{ width: "200px" }} src={img} alt="" />
        <div style={{padding:'5px',color:textColor}}>
          <h3>Name: Anas</h3>
          <h3>Web Developer</h3>
        </div>
      </div>
      <div style={ cardStyle }>
        <img style={{ width: "200px" }} src={img} alt="" />
        <div style={{padding:'5px',color:textColor}}>
          <h3>Name: Anas</h3>
          <h3>Web Developer</h3>
        </div>
      </div>
      <div style={ cardStyle }>
        <img style={{ width: "200px" }} src={img} alt="" />
        <div style={{padding:'5px',color:textColor}}>
          <h3>Name: Anas</h3>
          <h3>Web Developer</h3>
        </div>
      </div>
      <div style={ cardStyle }>
        <img style={{ width: "200px" }} src={img} alt="" />
        <div style={{padding:'5px',color:textColor}}>
          <h3>Name: Anas</h3>
          <h3>Web Developer</h3>
        </div>
      </div>
    </div>
    </>
  );
}
export default Inline;
