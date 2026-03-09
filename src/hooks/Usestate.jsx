import React, { useState } from 'react'

function Usestate() {

    const [change,setChange]=useState(true);
    function clicks(){
        setChange(!change);
    }

  return (
    <>
    <div>Usestate</div>
    <button onClick={clicks}>{change?"❤️":"💔"}</button>
    </>
  )
}

export default Usestate