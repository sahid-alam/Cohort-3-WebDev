import { useState } from 'react'
import './App.css'
import { useEffect } from 'react'
import { memo } from 'react'

// 1. some the benifits of recoil can be also achieved with useState using memo,
// memo api ; read the blog post
// 2. IMPORTANT : in react whenever a component (parent) re-renders, all of it's children re-render as well.

// 3. remove all the logic from CountComp, Increase, Decrease and in counter change the count state in every second and see the rerenders
// 4. react is not that smart to enough know that count is not passed to CountComp, Increase, Decrease . So you have to tell it
// 5. import memo to tell it
// 6. wrap memo around the function component (counter)
// or do the new approach call the memo and inside it write the funciton (add)
// it will give me a meoized component, that willnot re render unless a prop or state changes
// 6.2 wrap all the child components


function App() {

  return (
      <Counter />
  )
}

function Counter(){
  const [ count, setCount ] = useState(0)

  useEffect(() => {
    let interval = setInterval(() => {
      setCount(c => c + 1)
      console.log(count)
    }, 3000);
    console.log(count)

    return () => {
      clearInterval(interval)
    }

  },[])

  return <div>
      <CountComp count={count} />
      <br />
      <Increase setCount={setCount}/>
      <br />
      <Decrease setCount={setCount}/>
    </div>
}
// 6 . new approch , define the function component first and call it with memo, this aproach creates a new memoized component
// =>
// const memoizedCounter = memo(CountComp)

// 6. or you can do this
const CountComp = memo ( function ({count}){
  console.log(count)

  return <div>
    {count}
  </div>
})

// 6.2 memoized 
const Increase = memo (function ({setCount}) {
  function increase (){

  }

  return <div>
    <button onClick={increase}>Increase</button>
  </div>
})


const Decrease = memo (function ({setCount}) {
  function decrease (){

  }
  return <div>
    <button onClick={decrease}>Decrease</button>
  </div>
})

export default App
