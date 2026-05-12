import React, { useState } from 'react'

export default function About() {
    const[myStyle, setMyStyle] = useState(
        {
        color: "black",
backgroundColor: "white"
    })
    const[btnText, setBtnText] = useState("Enable Dark Mode")
const toggleStyle = ()=>{
    if(myStyle.color === "black"){
setMyStyle({
        color: "white",
backgroundColor: "black"
    })
    setBtnText("Enable Light Mode")
    }
    else{
        setMyStyle({
        color: "black",
backgroundColor: "white"
    })
    setBtnText("Enable Dark Mode")
    }
}

  return (
    <>
    <div style={myStyle}>
        <h2 className='mx-4 p-3'>About TextUtis</h2>
        <div className="jumbotron"style={myStyle}>
  <h3 className="display-5">Hello, world!</h3>
  <p className="lead">This is a simple hero unit, a simple jumbotron-style component for calling extra attention to featured content or information.</p>
  <hr className="my-4"/>
  <p>It uses utility classNamees for typography and spacing to space content out within the larger container.</p>
<div className="container">   
<button type='button' onClick={toggleStyle} className='btn btn-primary btn-lg my-4'>{btnText}</button>
</div>
</div></div>
    </>
  )
}
