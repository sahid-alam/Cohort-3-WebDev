import { useState, createContext, useContext } from "react"

// contexts usually sotred in separate files
// React.createContext() or simply import it
const BulbContext = createContext()


// we will store this provider in a separate file
function BulbProvider({ children} ) {
  const [BulbOn, setBulbOn] = useState(true); 
  
  return <BulbContext.Provider value={{BulbOn, setBulbOn}}>
    {children}
  </BulbContext.Provider>
}

function App() {  
  // const [BulbOn, setBulbOn] = useState(true); take it to the wrapper compenent 

  return <div>
    {/* after wraping it on a component all the child component will get acess to the props */}
    {/* in value provide what you want to store on the context */}
    {/* <BulbContext.Provider value={{BulbOn, setBulbOn}}>
      <Light />
    </BulbContext.Provider> */}

    {/* to use it without using .provider, we have wrap our component (light) inside a provider compnent  */}
    <BulbProvider>
      <Light />
    </BulbProvider>

  </div>
}

function Light() {

  return <div>
    {/* <LightBulb BulbOn = {BulbOn}/>
    <LightSwitch setBulbOn={setBulbOn} /> */}
    < LightBulb />
    <LightSwitch />
  </div>
}

// the problem is BulbOn state variable is inside LightBulb component but it has to be updated on ToggleBulb Component
// so here we have to roll the state up, take the state from here and put it on lca (lowest common ancestor),
//  for this case it is in LightBulb component, and them as a prop(it is a obj)
// it's bad practise, not optimal, many re render happens here

// function LightBulb ({BulbOn}) {
//   // const [BulbOn, setBulbOn] = useState(true);

//   return <div>
//     { BulbOn ? "Bulb On" : "Bulb off"}
//   </div>
// }

// using context api
function LightBulb ({}) {
  // const [BulbOn, setBulbOn] = useState(true);

  const { BulbOn } = useContext(BulbContext)
  return <div>
    { BulbOn ? "Bulb On" : "Bulb off"}
  </div>
}

// function LightSwitch ({setBulbOn}) {
//   function toggle () {
//     setBulbOn( c => !c )
//   }
//   return <div>
//     <button onClick={toggle}>Toggle the Bulb</button>
//   </div>
// }

// using context api
function LightSwitch () {

  const { setBulbOn } = useContext(BulbContext)

  function toggle () {
    setBulbOn( c => !c )
  }
  return <div>
    <button onClick={toggle}>Toggle the Bulb</button>
  </div>
}
export default App
