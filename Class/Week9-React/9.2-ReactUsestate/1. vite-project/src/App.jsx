import { useState, useEffect } from 'react'
import './App.css'

  // conditional rendering
function App() {

  let [counterVisible, setCounterVisible] = useState(true) // this is a state variable, it will be re-rendered when the state is changed

  let [count, setCount] = useState(0);
  useEffect(function(){
    setInterval( function(){
      setCounterVisible( visible => !visible)
      let clock = setInterval(function(){
        setCount(count => count + 1)
      }, 1000)
      return function() {
        console.log("unmounted")
        clearInterval(clock) // this will clear the interval when the component is unmounted
      }
    }, 4000)
  }, [])
 
  return <div> 
    <h1>Hi there </h1>
    {/*                               prop             */}
    {counterVisible ? <Counter count = {count}></Counter> : null}
   
    <h1>see the magic</h1>
    </div>
} /* learn new way of conditional rendering  { counterVisible && <Counter></Counter>} */


// props are used to pass data from parent to child component
function Counter(props) {  //counter component

  // let count = 0; // react don not change this raw variable, this is a local variable, it will not change when re-rendering the component
  // we need to use state to make it re-render

  //let [count, setCount] = useState(0); // raw hook from react library

  // console.log("inside counter componet") 
  // as we use Counter component only once in App return, this should be printed only once but it is printed every time we re-render the component, means setInterval is also called multiple times, react is callind counter component every time whenever state is changed this is because we are using setInterval inside the component, so it will be called every time the component is re-rendered

  /*
  setInterval(function(){
    setCount(count + 1)
  }, 1000)
*/

// we have to do hooking  into the lifecycle events of react, we can use useEffect hook to do this
// the first render is called mount or lifecycle event, and the last render is called unmount
// unmounting is when the component is removed from the DOM, and mounting is when the component is added to the DOM, re-rendering is when the component is updated in the DOM

// useEffect takes two arguments, a function and an array of dependencies

/*
  useEffect( function() {
    setInterval(function(){
      setCount(count + 1)
    }, 1000)
    console.log("mounted")
  }, [])
  */

  // in this dependency array, we can not put state variable, because it will create an infinte loop, because every time the state is changed, the component is re-rendered, and the useEffect is called again, and the setInterval is called again, and the state is changed again, and so on. So we have to put an empty array.


  //after introducing props it got comment out

/*
  useEffect( function() {
    console.log("on mounted")
    let clock = setInterval(function(){
      // setCount(count => count + 1) // this is a function that takes the previous state and returns the new state, this is called functional update
      // or
      setCount(function(count){
        console.log("inside setInterval")
        return count +  1
        
      })
    }, 1000)
    // cleanup function, this function will be called when the component is unmounted, we can use this to clear the interval
    return function() {
      console.log("unmounted")
      clearInterval(clock) // this will clear the interval when the component is unmounted
    }
    // this works only because dependency array is empty
    // react  knows that the counter component is unmounted, so it will call the cleanup function ( knows by change in the state of the component)
  }, [])
  
*/


  function increaseCount() {
    setCount(count + 1 )
  }

  function decreaseCount() {
    setCount(count - 1)
  }

  const resetCount = () => {
    setCount(0)
  }

  return <div>
    <h1>{props.count}</h1>
    <button onClick={increaseCount}>Increase Count</button>
    <button onClick={decreaseCount}>Decrease Count</button>
    <button onClick={resetCount}>Reset Count</button>

  </div>
}
export default App 
