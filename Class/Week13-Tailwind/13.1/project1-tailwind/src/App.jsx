import { useState } from 'react'
import './App.css'
import Button from './Components/Button'
import { Input } from './Components/Input'

function App() {

  return (
    <>
      <div className='h-screen bg-blue-700'>
        <Input type={"email"} placeholder={"Username"} />
        <Button disabled={false} childerns={"Sign up"}>Sign Up</Button>
      </div>
    </>
  )
}

export default App
