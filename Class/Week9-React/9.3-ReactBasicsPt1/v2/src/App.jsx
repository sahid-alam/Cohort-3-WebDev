import { useState } from 'react'
import { PostComponent } from './post'
import './App.css'
import { useEffect } from 'react';

function App() {
  
  // const posts =[{
    //   name: "sahid",
    //   subtitle: "290 followers",
    //   time: "2m ago",
    //   image: "https://assets-prd.ignimgs.com/2021/10/14/demonslayer-art-1634244394273.png",
    //   description: "Here is the roadmap to watch a demon slayer in 2025."
    // }]
    
  const [posts, setPosts] = useState([]) // we used usestate here but this time the value is an array

  // Create a state variable named count and a function to update it named setCount
  const [count, setCount] = useState(1); // next part linkedin notification

  const [countVibible, setCountVisible] = useState(true) // this is for the notification no

  // Create a state variable named currentTab and a function to update it named setCurrentTab that will be used to store the current tab number
  const [currentTab, setCurrentTab] = useState(1)

  // Create a state variable named tabData and a function to update it named setTabData that will be used to store the data for the current tab
  const [ tabData, setTabData] = useState({}) // initially empty object

   // Create a state variable named loading and a function to update it named setLoading that will be used to show a loading message
  const [loading, setLoading] = useState(true)

  // Mapping over 'posts' array to render each post as a PostComponent
  const postComponents = posts.map((post, index) => <PostComponent 
    key={index} // Add this key
    name={post.name}
    subtitle={post.subtitle}
    time={post.time}
    image={post.image}
    description={post.description}
  />)
    // [ <PostComponent />] array of components

  // Function to add a new post to the 'posts' state
  function addPost(){
    // posts.push won't re render the component
    // posts.push({
      //   name: "Lucky",
      //   subtitle: "promoted",
      //   time: "2m ago",
      //   image: "https://imgs.search.brave.com/ZACv93qZO57A2RrexnAjJi9CTpejuyu2aIGeB9-2beA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJhY2Nlc3Mu/Y29tL2Z1bGwvMTk0/OTM2My5qcGc",
      //   description: "Here is the roadmap to become a Web3 developer in 2024."
      // })

      // Using spread operator to add a new post while retaining existing posts
      setPosts([...posts, {
          name: "Lucky",
          subtitle: "promoted",
          time: "2m ago",
          image: "https://imgs.search.brave.com/ZACv93qZO57A2RrexnAjJi9CTpejuyu2aIGeB9-2beA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJhY2Nlc3Mu/Y29tL2Z1bGwvMTk0/OTM2My5qcGc",
          description: "Here is the roadmap to become a Web3 developer in 2024."
        }])
  }

   // Create a function named increaseCount that will increase the count state by 1
  function increaseCount() {
    // Call the setCount function to update the count state by 1
    // setCount(count + 1);
    
  }

  // useEffect hook to update the count state every 5 seconds 
  useEffect(()=> {
    console.log("setinterval")
    let clock = setInterval( 
      // increaseCount, 1000 ; this will not work cause here it is using count state variable but it is not a deoendency in the useEffect, so we can do it in two ways
      function(){
      console.log("setinterval")
      setCount( c => c + 1)
    }, 1000)

    // Return a cleanup function to clear the interval when the component unmounts
    return function(){
      console.log("clean")
      clearInterval(clock)
    }
  },[])

  useEffect(() => {
    console.log(count)
  }, [count])

// in setCount either we can hardcode the value or we can use the function form of setCount which will give us the previous value of count and then we can add 1 to it. This is useful when we are using setInterval or setTimeout

  useEffect(() => {
    setInterval(() => {
      setCountVisible( c => !c)
    }, 2000);
  }, [])

  // Use the useEffect hook to send a backend request to fetch the data for the current tab when the currentTab state changes
  useEffect(() => {
    // send a backend request to get data for this tab

    // Set the loading state to true to show a loading message 
    setLoading(true)

    console.log("send a backend request to get data for this tab " + currentTab)

    // Fetch the data for the current tab from the backend 
    fetch(`https://jsonplaceholder.typicode.com/posts/${currentTab}`)
      .then( async res => {
        const json = await res.json(); // here it returns json data as object
        setTabData(json) // Update the tabData state with the fetched data 
        console.log(json)
        setLoading(false) // Set the loading state to false to hide the loading message
      })
      // think of a loader
  }, [currentTab]) // Add the currentTab state as a dependency to the useEffect hook 
  

  return (
        <div>
          {/* navbar linkedin */}
          <div>
            {/* do no do this, setCount function do not return anything, it is used to set the state, insteat use a function */}
            {/* <button onClick={setCount("feed")} style={{color: currentTab == "feed"? "red" : "black"}}>Feed</button> */}
            {/* This immediately calls setCurrentTab(1) when the component renders, not when the button is clicked. It tries to assign the result of calling setCurrentTab(1), which is undefined, to the onClick prop — causing unexpected behavior. */}
            {/* in between we change from linkedin nav bar to todos cause of the api */}
            <button onClick={()=>{setCurrentTab(1)}} style={{color: currentTab == 1? "red" : "black"}}>Todo #1</button>
            <button onClick={()=>{setCurrentTab(2)}} style={{color: currentTab == "Notification"? "red" : "black"}}>Todo #2</button>
            <button onClick={()=>{setCurrentTab(3)}} style={{color: currentTab == 3? "red" : "black"}}>Todo #3</button>
            <button onClick={()=>{setCurrentTab(4)}} style={{color: currentTab == 4? "red" : "black"}}>Todo #4</button>
            <br />
            {loading == false? tabData.title : "loading..."}
          </div>

          <br />

          {/* Apply "loading..." styles to the div element */}
          
          <div style={{backgroundColor: "#dfe6e9", height: "80vh"}}>
            <button onClick={addPost}>add Post</button>
            <div style={{ display: "flex", justifyContent: "center"}}>
              <div>
                {
                  postComponents
                }
              </div>
            </div>
          </div>


          { /* likedin notificaiton */}
          <div style={{ background: "#dfe6e9", minHeight: "100vh", padding: 20 }}>
            {/* Display the count state in a div */}
            {<div
                style={{
                    background: "red",
                    borderRadius: 30,
                    width: 20,
                    height: 20,
                    paddingLeft: 10,
                    paddingTop: 5,
                    position: "relative",
                    left: 8,
                    top: 12,
                    display: "flex",
                    justifyContent: 'center',
                    alignItems: "center"
                }}
            >
                {countVibible &&   count}
            </div>}
            {/* Add an image */}
            <img
                src="https://cdn-icons-png.flaticon.com/512/472/472371.png"
                style={{
                    width: 30,
                    height: 30,
                }}
            />
            {/* Add a button that will call the increaseCount function when clicked */}
            <button
                onClick={increaseCount}
                style={{
                    marginLeft: 10,
                    padding: 10,
                    borderRadius: 5,
                    cursor: "pointer",
                }}
            >
                Increase the Count
            </button>
          </div>
        
        </div>
  )

}
export default App

