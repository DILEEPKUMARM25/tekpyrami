import React, { useRef } from 'react'

function UserRef() {

    const inputref=useRef();
    function focuss(){
        inputref.current.focus();
    }
     function bgb(){
        inputref.current.style.color="blue";
        inputref.current.style.fontSize="20px"
    }
  return (
    <div>
        <input type="text" ref={inputref} />
        <button onClick={focuss}>focus</button>
        <button onClick={bgb}>BGB</button>

    </div>
  )
}

export default UserRef