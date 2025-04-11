import { useRef, useState } from "react";
import { Chat } from "./scroll"
//  useRef refers to value, such that when you change the vale, the component DOES NOT RE-RENDER

function App() {
  //DOM application
  const inputRef = useRef();
  function focusOnInput() {
    inputRef.current.focus()
  }

  // value application
  const [ counter, setCounter ] = useState(1)
  // const [ timer, setTimer ] = useState(0)
  // instead of doin that if we use useRef we can get rid of the extra rerender caused by setTimer
  const timer = useRef(null);

  function startTimer(){

    if (timer.current != null) return

    timer.current = setInterval(() => {
      setCounter(c=>c+1)
    }, 1000);
    // setTimer(value)
  }

function stopTimer(){
  console.log(timer)
  clearInterval(timer.current)
  timer.current = null
}
  //raw variables are reinitiallise to it's starting value in every render even if you change it in the next step,

  //again watch lecture for why not use  useState approach : in this even if the content in the window haven't change one exatara rerender occurs due to the seTimer state var imediately called.

  // when use useRef: you want something to persist across re renders, but you do not want re render the variable/component itself or you can say  when you want to keep a value across re-renders without causing a re-render. 🚀

  return <div>
    sign up
    <input ref={inputRef} type={"text"} />
    <input type={"text"} />
    <button onClick={focusOnInput}>submit</button>

    <div>
      <div>
      {counter}
      </div>
      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
    </div>
    <br /> <br />
    <div>
      <Chat />
    </div>
  </div>
}
export default App
