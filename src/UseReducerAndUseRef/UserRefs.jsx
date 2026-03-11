import React, { useRef, useState } from 'react'

function UserRefs() {
    const[count,setCount]=useState(0);
   const  refuse= useRef(0);
   refuse.current++;
   console.log("render")
  return (
    <div>
    <h1>count : {count}</h1>
    <h1>ReCounter : {refuse.current}</h1>
    <button onClick={()=>setCount(count+1)}>increment</button>
    </div>
  )
}

export default UserRefs