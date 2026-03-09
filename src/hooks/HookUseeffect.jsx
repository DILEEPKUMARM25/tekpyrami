import React, { useState } from 'react'

function HookUseeffect() {
const [count,setCount]=useState(0);

function change(){
   setCount(count+1);
}

  return (
    <>
    <div>HookUseeffect</div>
    <p>{count}</p>
    <button onClick={change}>click</button>
    </>
  )
}

export default HookUseeffect