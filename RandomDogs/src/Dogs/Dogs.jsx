import React, { useState } from 'react'
import './dogs.css'
const Dogs = () => {
  const[dog,setDog]=useState('');
  async function loadData(){
    const url='https://dog.ceo/api/breeds/image/random';
    const response=await fetch(url);
    const result=await response.json();
    setDog(result.message);
  }
  return (
    <>
      <div className="mainDiv">
        <div className="heading">
          <h1>random Dogs</h1>
        </div>
        <div className="buttonSection">
          <button onClick={loadData}>Load Dog</button>
        </div>
        <div className="imageSection">
          <img src={dog} alt="" />
        </div>
      </div>
    </>
  )
}

export default Dogs
