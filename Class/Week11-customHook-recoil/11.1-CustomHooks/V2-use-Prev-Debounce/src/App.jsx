
import { use, useEffect, useReducer, useRef, useState } from 'react'
import './App.css'
import { usePrev } from './Hooks/usePrev';

// use usehooks.com to expose these custom hooks rather writting it by youselves

// 1st logic
function useDebounce( fetchFn ) {
  const currentClock = useRef(); // used ref here because, do no want rerender when clock gets resets

  const fn = () => {
    clearTimeout(currentClock.current)
    currentClock.current = setTimeout(fetchFn, 30 )
  }

  return fn
}

// 2nd logic 
const useDebounce2 = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
      const handler = setTimeout(() => {
          setDebouncedValue(value);
      }, delay);

      return () => {
          clearTimeout(handler);
      };
  }, [value, delay]);

  return debouncedValue;
};

function App() {
  const [ state, setState ] = useState(0);
  const prev = usePrev(state);


  // useDebounce implimentation - 1
  function sendDataToBackend () {
    fetch("api.amazon.com/search/")
  }
  const debouncedFn = useDebounce(sendDataToBackend)

  //useDebounce implimentation - 2
  
  const [ inputVal , setInputVal ] = useState(""); // empty input
  const debouncedVal = useDebounce2( inputVal, 200 )

  function change (e) {
    setInputVal(e.target.value)
  }

  useEffect( () => {
    // expensive opereations
    // fetch
    fetch("api.amazon.com/search/")
    console.log("expensive operation")

  }, [debouncedVal]) // here debounce value do the operation after  some time, it will take some time to update after inputval updates

  return <>
    <p>{state}</p>
    <button onClick={ () => { setState( s => s + 1) }}>Click me</button>
    <p>The previous value was { prev }</p>
    <div>
      <input type="text" name="" id="" onChange={debouncedFn} style={{outline: "none"}} placeholder='First'/>
      <br />
      <input type="text" name="" id="" onChange={change} style={{outline: "none"}} placeholder='Second'/>

    </div>
  </>
}

export default App
