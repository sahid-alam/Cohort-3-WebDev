import React, { useState, useEffect } from 'react';
import ErrorBoundary from './error';

function App() {
  const [ isShown, setIsShown ] = useState(true);
  
  function toggle(){
    setIsShown( s => !s )
  }
  

  return (
    // Fragments are used to group a list of children without adding extra nodes to the DOM
  <>
      {/* wrap it inside a error bourndary */}
      <ErrorBoundary>
        <Card1 />
      </ErrorBoundary>
        <Card2 />

      <button onClick={toggle}>Toggle</button>
      {isShown && <MyComponent />}
      <MyClassComponent />

  </>
  )

}

//lifecycle event means the events like mounting, updating(re-rendering), and unmounting of a component
// Functional component lifecycle events
function MyComponent() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('Component mounted or count updated');

  }, [count]); // Runs on mount and when count changes

	useEffect(() => {
		    console.log('Component mounted');
    return () => {
      console.log('Component will unmount');
    };
	}, [])

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

// class component lifecycle events
class MyClassComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  componentDidMount() {
    console.log('Component mounted');
  }

  componentDidUpdate(prevProps, prevState) {
    console.log('Component updated');
  }

  componentWillUnmount() {
    console.log('Component will unmount');
  }

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Increment
        </button>
      </div>
    );
  }
}

// error bourndary throw error
function Card1(){
  throw new Error('error in rendering')

  return <div style={{backgroundColor: 'seashell', padding: 20, margin:10}}>
    Hi there
  </div>
}
function Card2(){

  return <div style={{backgroundColor: 'seashell', padding: 20, margin:10}}>
    hello
  </div>
}

export default App
