import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="container w-[100vw] h-[8vh] flex justify-center items-center">
    <div className="nav flex justify-center items-center space-x-1 gap-x-4">
       <a href="/" class="logo-link">
        <img src="apple-logo.png" alt="apple logo"></img>
      </a>
   </div>
    </div>

        
  )
}

export default App
