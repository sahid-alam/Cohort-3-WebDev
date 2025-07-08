import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const [ socket, setSocket ] = useState()
  const inputRef = useRef()
  // to connect to the websocket, connect on and only the first mount
  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080") // this will initiate a websocket connection to thte server

    //@ts-ignore
    setSocket(ws)
    ws.onmessage = (ev) => {
      alert(ev.data)
    }
  },[])
  function sendmessage(){
    if (!socket) {
      return
    }
    //@ts-ignore
    const message = inputRef.current.value;
    //@ts-ignore
    socket.send(message)
    console.log("msg sent")
  }

  return <>
  <div>
    <input ref = {inputRef} type="text" placeholder='type a message' />
    <button onClick={sendmessage}>Send</button>
  </div>
  </>

}

export default App