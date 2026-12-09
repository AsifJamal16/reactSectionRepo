import React, { useState } from 'react'
import './toggle.css'
const Toggle = () => {
  const[toggle,setToggle]=useState(false);
  const[inputType,setInputType]=useState('password')

  function btnHandler(){
    setToggle(!toggle);
    inputType === 'password' ? setInputType('text') : setInputType('password')
  }
  
  return (
    <>
      <div className="mainDiv">
        <div className="headingDiv">
          <h1>Toggle Password</h1>
        </div>
        <div className="buttonInput">
          <div className="inputSection">
            <input type={inputType} maxLength={8}/>
          </div>
          <div className="buttonSection">
            <button onClick={btnHandler}>
              {!toggle ? 'Show' : 'Hide'}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Toggle
