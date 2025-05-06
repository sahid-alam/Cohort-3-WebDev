import { useState } from 'react'
import './App.css'

function App() {
  return (
        // Apply inline styles to the div element
    <div style={{backgroundColor: "#dfe6e9", height: "100vh"}}>

      {/* Call ToggleMessage component here to render it in the App component */}
      <ToggleMessage />
      <ToggleMessage /> 
      {/* both will have separate state variables, so when you click on one button, the other will not be affected */}

      <div style={{ display: "flex", justifyContent: "center"}}>
        <div>
          <div>
            <br />
            {/* Call PostComponent here with props to render it in the App component */}
            <PostComponent 
              name={"Harkirat"}
              subtitle={"20 followers"}
              time={"2m ago"}
              image={"https://appx-wsb-gcp-mcdn.akamai.net.in/subject/2023-01-17-0.17044360120951185.jpg"}
              description={"What to know how to win big? Check out how these folks won $6000 bounties"}
            />
            <br />
          </div>
          <div>
            <PostComponent 
              name={"Lucky"}
              subtitle={"promoted"}

              image={"https://imgs.search.brave.com/ZACv93qZO57A2RrexnAjJi9CTpejuyu2aIGeB9-2beA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJhY2Nlc3Mu/Y29tL2Z1bGwvMTk0/OTM2My5qcGc"}
              description={"Here is the roadmap to become a Web3 developer in 2024."}
            />
            <br />
          </div>
          <div>
            <PostComponent 
              name={"Sahid"}
              subtitle={"promoted"}

              image={"https://assets-prd.ignimgs.com/2021/10/14/demonslayer-art-1634244394273.png"}
              description={"🌱 Byte by Byte – Day 51 (Web Development Edition)"}
            />
            <br />
          </div>
        </div>
      </div>
    </div>
  ) 
}

// Create a function component named ToggleMessage to render it in the App component
function ToggleMessage(){
  const [isVisibel, setisVisible] = useState(false)
  const [notifications, setNOtifications] = useState(0)
  // react only tracks the state variables not any other variables you make

  function toggle(){
    setisVisible(!isVisibel) 
    setNOtifications(notifications +1)
  }
  
  return (
    <div>
      <button onClick={toggle}>
        Toggle Message
      </button>
      {isVisibel ? <p>This message is conditionally rendered!</p>: null}
      {notifications}
    </div>
  )
}


// Create a style object to apply styles to the div element in PostComponent
const style = { width: 200, backgroundColor: "white", borderRadius: 10, borderColor: "grey", borderWidth: 1, padding: 20}

// Create a function component named PostComponent with props to render it in the App component
// to pass props in react component, you need to pass them in curly braces
function PostComponent({name, subtitle, time, image, description}){
  // return JSX that will be rendered
        // Apply style object to the div element
  return <div style={style}>
    <div style={{display: "flex"}}>
      <img src={image} 
      style={{
        width: 30,
        height: 30,
        borderRadius: 20
        }} />
        <div style={{fontSize: 10, marginLeft: 10}}>
          <b>{name}</b>
          <div>{subtitle}</div>

          {/* to render this div conditionally, put it in curly braces and then put the condition infront */}
          {/* Condition is applied is ..like if time is not equal to undefined then do this or return null...its kind of if else statement */}
          {/* or you  can use ternary operator using null */}
          {time !=undefined && <div style={{display: "flex"}}>
            <div>{time}</div>
            <img src="https://imgs.search.brave.com/HR4XL7q_XpiQSqNwAl17jYkdNBrGw-fKdXxJlCr-uls/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTM3/MDc3ODM3Ni9waG90/by9jbG9jay02LW9j/bG9jay5qcGc_cz02/MTJ4NjEyJnc9MCZr/PTIwJmM9VTZKUXI5/UFdPYmVuY2lOMHVj/QkgycXJFeWd5WlY4/VUdDem1UQ1pVRnVE/cz0"
                 style={{ width: 20, height: 15 }}
            />
          </div>}
        </div>
    </div>
    <div style={{fontSize: 12}}>
      {description}
    </div>
  </div>
}

export default App
