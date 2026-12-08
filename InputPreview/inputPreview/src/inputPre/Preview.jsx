
import React, { useState } from 'react'
import './preview.css'

const Preview = () => {
  const [textInput, setTextInput] = useState('');

  function inputHandler(e) {
    setTextInput(e.target.value);
  }

  return (
    <>
      <div className="mainDiv">
        <div className="headingSection">
          <h1>Input Preview</h1>
        </div>
        <div className="textSection">
          <textarea
            value={textInput}
            onChange={inputHandler}
            maxLength={60}
            placeholder='enter message'
          ></textarea>
        </div>

        <div className="paraSection">
          <p>{textInput}</p>
        </div>

        <p className='alertMessage'>
          {
            textInput.length !== 60
              ? `${60 - textInput.length} characters remaining`
              : `maximum character reached`
          }
        </p>
      </div>
    </>
  )
}

export default Preview
