
import { useState } from 'react';
import './App.css';
//  import About from './components/About';
import Navbar from './components/Navbar';
 import TextForm from './components/TextForm';
// import {
//   BrowserRouter,
//   Routes,
//   Route,
// } from "react-router-dom";

function App() {
  const[mode, setMode] = useState('light')
  const toggleMode = ()=>{
if(mode === 'light'){
  setMode('dark')
  document.body.style.backgroundColor = '#262b2eff'
  document.body.style.color = 'white'
}else{
  setMode('light')
  document.body.style.backgroundColor = 'white'
  document.body.style.color = 'black'
}
  }
  return (
<>
   {/* <BrowserRouter> */}
   <Navbar title = "TextUtils" aboutText = "About TextUtils" mode={mode} toggleMode={toggleMode}/>
   <div className="container my-3">
      {/* <Routes> */}
        {/* <Route exact path="/" element={<TextForm heading="Enter the text below to analyze" mode={mode}/>} />
        <Route exact path="/about" element={<About/>} />
      </Routes> */}
    <TextForm heading="Enter the text below to analyze" mode={mode}/>
{/* <About/> */}
   </div>
    {/* </BrowserRouter> */}
    </>
  );
}

export default App;
