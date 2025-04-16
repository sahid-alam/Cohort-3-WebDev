import { RecoilRoot, useRecoilValue, useSetRecoilState } from 'recoil'
import { useState } from 'react'
import { CounterAtom } from './store/atoms/counter'
import './App.css'

// heads up recoil doesn't work with react 19

// step 1 : Wrap the app inside a RecoilRoot
// step 2 : Create a counter atom outside in a different file , store , where all the stae management things are stored
// step 3 : write the counter atom in counter.js
// step 4 : remove all the props from app.jsx
// step 5 : current count needs the currect value of the CountAtom (use this hook useRecoilValue )
// step 6 : in increase/decrease component we need setCount,  ( use this hook useSetRecoilState, sort of setter/updater)


function App() {
  
  return (
    // step 1 : Wrap the app inside a RecoilRoot
    <RecoilRoot>
      <Counter />
    </RecoilRoot>
  )
}

function Counter(){
  // const [ count, setCount ] = useState(0)
  return <div>
    {/* <div>
      <CountCount count={count} />
      <br />
      <Increase setCount={setCount}/>
      <br />
      <Decrease setCount={setCount}/>
    </div> */}
    
    <div>
    <CountCount />
      <br />
      <Increase/>
      <br />
      <Decrease/>
    </div>

  </div>
}

// removed the count prop
function CountCount() {
  // step 5 : current count needs the currect value of the CountAtom, 
  // can get it by using the following hook by recoil
  const count = useRecoilValue(CounterAtom)
  // Now this component has now subscibed to the Value of  this CounterAtom

  return <div>
    {count}
  </div>
}

// removed the setCount prop
function Increase() {
  // step 6 : in increase/decrease component we need setCount ( use this hook useSetRecoilState)
  const setCount = useSetRecoilState(CounterAtom)
  // now this component is sort of subscribe to the setter, this doesn't need the acess to the value

  function increase (){
    setCount(c=>c+1)
  }

  return <div>
    <button onClick={increase}>Increase</button>
  </div>
}

// removed the setCount prop
function Decrease() {
  // step 6 :
  const setCount = useSetRecoilState(CounterAtom)

  function decrease (){
    setCount(c=>c-1)
  }
  return <div>
    <button onClick={decrease}>Decrease</button>
  </div>
}

export default App
