import React, {useState} from 'react'

export default function TextForm(props) {
    const handleUpClick = ()=>{
        // console.log("uppercase was clicked" + text)
        let newText = text.toUpperCase();
        setText(newText);
    }
    const handleLowClick = ()=>{
        // console.log("uppercase was clicked" + text)
        let newText = text.toLowerCase();
        setText(newText);
    }
    const handleClear = ()=>{
        // console.log("uppercase was clicked" + text)
        let newText = ("")
        setText(newText);
    }
    const HandleExtraSpaces = ()=>{
        let newText = text.split(/[ ]+/)
        setText(newText.join(" "))
    }
    const handleCopy = ()=>{
        var text = document.getElementById("mybox");
        text.select();
        navigator.clipboard.writeText(text.value);
    }
     const handleOnChange = (event)=>{
        // console.log("On Change")
        setText(event.target.value)
    }
    const [text, setText] = useState('');
  return (
    <>
<div className='container'>
    <h2>{props.heading}</h2>
  <div className="form-group">
    <textarea className="form-control" value={text} onChange={handleOnChange} id="mybox" rows="8"></textarea>
    </div>
    <button className="btn btn-primary mx-2" id='btn' onClick={handleUpClick}>Convert to Uppercase</button>
     <button className="btn btn-primary mx-2" id='btn' onClick={handleLowClick}>Convert to Lowercase</button>
     <button className="btn btn-primary mx-2" id='btn' onClick={handleClear}>Clear</button>
     <button className="btn btn-primary mx-2" id='btn' onClick={handleCopy}>Copy</button>
     <button className="btn btn-primary mx-2" id='btn' onClick={HandleExtraSpaces}>Remove Extraspaces</button>
</div>
<div className="container my-3">
<h2>Your text summary</h2>
<p>{text.split(" ").length} words and {text.length} characters</p>
<p>{0.008 * text.split(" ").length} Minutes to read</p>
<h2>Preview</h2>
<p>{text.length>0?text:"Enter something in the textbox to preview it here"}</p>
</div>
</>
  )
}
