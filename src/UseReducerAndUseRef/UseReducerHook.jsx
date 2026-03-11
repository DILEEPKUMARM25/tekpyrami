import React, { useReducer } from 'react'

function UseReducerHook() {
    const intialstate={count:0};
const[state,dispatch]=useReducer(reducer,intialstate);


function reducer(state,action){
    switch(action.type){
        case "increment": return {count:state.count + action.payload};
         case "mulByTwo": return {count:state.count*2};
          case "dec": return {count:state.count-1};
           case "payload": return {count:state.count+action.payload};
           case "restart": return {count:0};
    }
}

function dec(){
    dispatch({type:"dec"})
}
  return (
    <div>
        <h1>UseReducerHook</h1>
        <h2>{state.count}</h2>
        <button onClick={()=>dispatch({type:"increment", payload:1})}>increment</button>
        <button onClick={dec}>decrement</button>
        <button onClick={()=>dispatch({type:"restart"})}>restart</button>

        <button onClick={()=>dispatch({type:"mulByTwo"})}>mulByTwo</button>
         <button onClick={()=>dispatch({type:"payload", payload:100})}>payload</button>

    </div>
  )
}

export default UseReducerHook