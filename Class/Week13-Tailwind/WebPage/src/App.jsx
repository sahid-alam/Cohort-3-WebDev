import { useState } from 'react'
import './App.css'
import { Side } from './Components/Side.jsx'
import OTPVerification from './Components/OTPVerification.jsx'

function App() {
  const [ isOpen, setIsOpen ] = useState(true)

  return (
    <div className='h-screen w-full'>
      {/* <Side isOpen={isOpen}/> */}
      <OTPVerification />
    </div>
  )
}

export default App
