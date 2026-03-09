import React, { useState } from 'react'
import Button from '../../components/Button'

export default function UseMemo() {
    const [count,setCount]=useState(0);
function counts(){
setCount(count+1);
}

  return (
   <>
   <p>{count}</p>
   <Button Onclicks >Increase</Button>
   </>
  )
}
