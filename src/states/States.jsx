import React, { useState } from 'react'

function States() {
const [count,setCount]=useState(0);
const [like,setLike]=useState(false);
 function incre(){
    setCount(count+1);
}
 function decre(){
    setCount(count-1);
}
 function restart(){
    setCount(count*0);
}

 function likes(){
    setLike(! like);
}

  return (

    <div>
        <h2>{count}</h2>
        <button onClick={incre}>increment</button>
        <button onClick={decre}>decrement</button>
        <button onClick={restart}>restart</button>
        <button onClick={likes}>{like?"❤️":"🤍"}</button>
    </div>
  )
}

export default States