import React from 'react'
import Button from './Button'
import Welcome from './Welcome'
import Code from './Code'

function App() {
  return (
    <div id='app'>
      <div className='card'>
        <Welcome />
        <Code />
        <Button />
      </div>
    </div>
  )
}

export default App
