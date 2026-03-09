import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterNav } from './Routing/Nav/RouterNav'

// import { RouterNav } from './router/Nav/RouterNav'
// import './index.css'
// import App from './components/App.jsx'
// import Props from './props/Props.jsx'
// import States from './states/States.jsx'

// import ReactMemo from './Optimize/Reactmemo/ReactMemo.jsx'
// import UseCallbackExample from './Optimize/UsecallBack/UseCallbackExample.jsx'
// import UseMemo from './Optimize/UseMemo/UseMemo.jsx'
// import Usestate from './hooks/Usestate.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App />  this Components based on architecture */}
    {/* <Props /> */}
    {/* <States/> */}
  <RouterNav/>
    {/* <ReactMemo/> */}
    {/* <UseCallbackExample/> */}
    {/* <UseMemo/>  */}
    {/* <Usestate/> */}
    
  </StrictMode>
)
