import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import InputForm from './components/InputForm'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <InputForm/>
    </div>
  )
}

export default App
