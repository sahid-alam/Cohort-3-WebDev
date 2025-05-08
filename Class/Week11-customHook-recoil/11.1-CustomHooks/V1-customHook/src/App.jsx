import { useEffect, useState } from "react"
import { useFetch, usePostTitle } from "./hooks/useFetch";

//custom hook
function useCounter() {
  const [count, setCount ] = useState(0);
  function increaseCount () {
    setCount(c => c + 1 )
  }
  return {
    count: count,
    increaseCount: increaseCount
  }
 }

function App() {
  
  // moving these logic to a custom hook useFetch, in a separate file
  // const [post, setPost ] = useState({})
//   async function getPost() {
//     const reponse = await fetch("https://jsonplaceholder.typicode.com/posts/1")
//     const json = await reponse.json()
//     setPost(json)
//   }
// // in react you can't make useEffect's first argument as async, so put the fetch logic to a separate async function
//   useEffect( () => {
//     getPost();
//   }, [])

// import it
  const postTitle = usePostTitle();

  const [ currentPost, setCurrentPost ] = useState(1);

  const { finalData, loading } = useFetch("https://jsonplaceholder.typicode.com/posts/" + currentPost);
  // can use these libraries : react swr, tanstack query
  // now the problem is to work it with dynamic backends
  // solution : correcting the dependency array in useFetch, add dependency of url, 
  // so that it gets called whenever the url changes
  // doubt : but the url is not a state variable,
  // next prblm : flash shown when fetching different posts
  // solution : correct it by adding anohter loading key ( UI )in the returned object

  return (
    <div>
      <Counter />
      <Counter />
      <Counter />
      {/* here everu counter hase separate state variabels, cause writing the logic in usCounter or in the Counter component itself is the same thing */}
      { postTitle }
      <div>
        <br />
        <button onClick={() => { setCurrentPost(1) }} >1</button>
        <button onClick={() => { setCurrentPost(2) }} >2</button>
        <button onClick={() => { setCurrentPost(3) }} >3</button>
        <br />
        <br />
        { loading == false?  JSON.stringify(finalData) : "loading..."  }

      </div>
      
    </div>
  )
}

function Counter () {
  const { count, increaseCount } = useCounter();
  return <div>
    <button onClick={increaseCount}>Increase {count}</button>
  </div>
}

export default App
