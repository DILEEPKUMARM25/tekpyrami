import React from 'react'
import Parent from './Parent'

function Props() {
    let a="hii parent component";
  return (
    <div>
        <h1>Pass Data from Parent to child by Using Props</h1>
        <Parent a={a}></Parent> 
        
    </div>
  )
}

export default Props