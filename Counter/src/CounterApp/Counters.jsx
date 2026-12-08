import React, { useState } from 'react'
import './counter.css'
const Counters = () => {
  const[count,setCount]=useState(0);
  const[para,setPara]=useState('');
  function increaseHandler(){
    if(count==10){
      alert('you have reached the higher limit ')
      return;
    }
    setCount(count+1)
  }
  function decreaseHandler(){
    if(count==0){
      alert('this is minimum limit');
      return ;
    }
    setCount(count-1);
  }
  return (
    <>
      <div className="mainDiv">
        <div className="headingDiv">
          <h2>{count}</h2>
        </div>

        <div className="buttonDiv">
          <button onClick={increaseHandler} disabled={count === 10}>Increase</button>
          <button onClick={decreaseHandler} disabled={count === 0}>Decrease</button>
        </div>
        <div className="alertDiv">
          <h5>
            {
              count==10?'this is maximum limit':
              count === 0 ?'this is minimum limit':''
            }
          </h5>
        </div>
      </div>
    </>
  )
}

export default Counters
