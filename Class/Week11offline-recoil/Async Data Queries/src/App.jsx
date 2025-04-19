import './App.css'
import { RecoilRoot, useRecoilState, useRecoilValue, useSetRecoilState } from 'recoil'
import { notifications, totalNotificationSelector } from './atoms'
import { useEffect } from 'react'
import axios from 'axios'

function App() {
  return <RecoilRoot>
    <MainApp />
  </RecoilRoot>
}

function MainApp() {
  const [networkCount, setNetworkCount] = useRecoilState(notifications)
  const totalNotificationCount = useRecoilValue(totalNotificationSelector);

  // useEffect(() => {
    // fetch
    // axios.get("http://localhost:3000/notification")
    // .then(res => {
    //   setNetworkCount(res.data)
    //   console.log(res.data)
    // })
  // }, [])
  // by fetching here their will be a flash of default values on the screen
  // solution : rather then returning a object form the atom, hit the backend get the data and store that in the atom itself
  // this is how the async data Queries are done, basically move this use effect in the atom's default
  // next step in atoms.jsx

  return (
    <>
      <button>Home</button>
      
      <button>My network ({networkCount.network >= 100 ? "99+" : networkCount.network})</button>
      <button>Jobs {networkCount.jobs}</button>
      <button>Messaging ({networkCount.messaging})</button>
      <button>Notifications ({networkCount.notifications})</button>

      <button>Me ({totalNotificationCount})</button>
    </>
  )
}

export default App