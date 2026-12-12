import React from 'react'
import './list.css'
import { useState } from 'react'
const Lists = () => {
  const[users,setUsers]=useState([]);
  async function featUsers(){
    const url='https://jsonplaceholder.typicode.com/users';
    const response= await fetch(url);
    const result=await response.json();
    setUsers(result);
  }
  return (
    <>
      <div className="mainDiv">
        <h1>UserLists</h1>
        <button onClick={featUsers}>Load Users</button>
        <div className="userList">
          <ul>
            {
              users.map((ele)=>{
                return(
                  <li key={ele.id}>
                  id:{ele.id}
                  <br />
                  username:{ele.username}
                  <br />
                  email:{ele.email}
                </li>
                )
              })
            }
          </ul>
        </div>
      </div>
    </>
  )
}

export default Lists
