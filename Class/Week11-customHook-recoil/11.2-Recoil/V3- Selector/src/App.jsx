import { useState } from 'react'
import './App.css'
import { RecoilRoot, useRecoilState, useRecoilValue, useSetRecoilState } from 'recoil'
import { CounterAtom, evenSelector } from './store/counter'


// in context api we can not select for which  specific states for components so that it will only re render for that specific state chnge only
// we can do in by breaking down the context but it will be harder to read and ...
// but recoil will make it easy

// pure funciton : a fn which takes and input and returns the same as output, does not make am 

// 1. make a counter atom ( resent in src/store)
// 2. make a selector ( should have create in a seperate folder selector) (present in src/store)
// 3.

function App() {

  // const [ count, setCount ] = useRecoilState(CounterAtom)  
  // it will give both value and setter


  return <div>
    <RecoilRoot>
      <Counter />
      <IsEven />
      <Buttons />
    </RecoilRoot>
  </div>
}

function Buttons ( ) {
  //buttons on need the setter
  const setCount = useSetRecoilState(CounterAtom)
  function increase () {
    setCount(c => c + 2)
  }
  function decrease () {
    setCount(c => c - 1)
  }
  return <div>
    <button onClick={increase}>Increase</button>
    <button onClick={decrease}>Decrease</button>
  </div>
}

function Counter () {
  const count = useRecoilValue(CounterAtom)
  return <div>
    {count}
  </div>
}

function IsEven () {
  // it is not subscribed to the atom, it is subscribe to the derive state called evenSelector
  const even = useRecoilValue(evenSelector)
  return <div>
      {even ? "EVEN" : "ODD"}
    </div>
}
export default App
