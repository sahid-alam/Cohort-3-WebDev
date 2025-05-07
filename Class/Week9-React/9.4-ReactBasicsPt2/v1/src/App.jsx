import { useState } from "react"
import  { Component } from 'react';


function App() {

  const todos = [{
    title: "Go to gym",
    done: true
  }, {
    title: "cohort lecture",
    done: false
  }]

  // rendering a list in react
  // you need to pass a key prop to each element in the list because react needs to know which elements have changed, are added, or are removed
  const todoComponents = todos.map( (todo, index) => <Todo key={index} title={todo.title} done={todo.done}/>)


  return ( <div>
    {/* card render */}
    <div >
      <Card children={<div><h2>Card Title</h2>
        <p>This is some content inside the card.</p></div>}
      />
      <Card>
        <div style={{color: "green"}}> 
          <h2>Another Card</h2>
          <p>This card has different content!</p>
        </div>
      </Card> 
      {/* children prop can be used like this without writing children={ } */}
    </div>
    
    {/* Card2 render */}
    {/* inline styles are writes as an object */}
    <div style={{ display: "flex" }}> 
              {/* Render Card with inline content passed as innerContent prop */}
              <Card2
                  innerContent={
                      <div style={{ color: "grey" }}>
                          What do you want to post
                          <br />
                          <br />
                          <input type="text" style={{backgroundColor: "rgb(117, 117, 117)", borderRadius: 5, outline: "none", color: "whitesmoke"}} />
                      </div>
                  }
              />
              {/* Render Card with a string passed as innerContent */}
              <Card2 innerContent="Hi there" />
    </div>
    
    {/* todo render */}
    <div>
      {todoComponents}
    </div>

    {/* class based component render */}
    <div>
      <ClassCounter />
    </div>

  </div>
  )
}

// generic card component
function Card({ children}) {
  return (
    <div style={{
      border: '1px solid #ccc',
      backgroundColor: "rgb(234, 231, 229)", 
      color: "black",
      borderRadius: 7, 
      padding: 10, margin: 10,  
      boxShadow: '2px 2px 5px rgba(0, 0, 0, 0.1)', 
      }}>
    { children }
    </div>
  )
}

// Define the Card component that receives innerContent prop and renders it inside the styled div
function Card2({ innerContent }) {
    return (
        <div
            style={{
                background: "black",
                color: "white",
                borderRadius: 10,
                padding: "10px",
                margin: "10px",
                boxShadow: "2px 2px 5px rgba(0, 0, 0, 0.1)",
            }}
        >
            {innerContent}
        </div>
    );
}

function Todo({title, done}){
  return <div>
    {title} - {done? "done" : "not done" }
  </div>
}

// class based component
class ClassCounter extends Component {
    state = { count: 0 };

    increment = () => {
        this.setState({ count: this.state.count + 1 });
    };

    render() {
        return (
            <div>
                <p>Count: {this.state.count}</p>
                <button onClick={this.increment}>Increment</button>
            </div>
        );
    }
}


export default App
