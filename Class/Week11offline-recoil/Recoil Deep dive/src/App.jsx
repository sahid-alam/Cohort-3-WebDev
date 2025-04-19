import { useMemo, useState } from 'react'
import './App.css'
import { RecoilRoot, useRecoilState, useRecoilValue } from 'recoil'
import { jobsAtom, messagingAtom, networkAtom, notificationsAtom, totalNotificationSelector } from './atoms'

// 1. define buttons
// 2. define the atoms
// 3. wrap the toplevel component inside the RecoilRoot
// every component that uses a recoil hook (in our case App) we need to wrap this App component somehow inside RecoilRoot
// in our case we will make a component whoch will render the buttons and will render it in app by wraping with RecoilRoot
// 4. rendering the atoms in their respective components
// 5. showing the total count in the Me button
// 1st memo approach
// 2nd sector


function App() {

  return (
    <RecoilRoot>
      <MainApp />
    </RecoilRoot>
  )
}

function MainApp ( ) {

  const networkNotificationCount = useRecoilValue(networkAtom)
  const jobsNotificationCount = useRecoilValue(jobsAtom)
  const [messagingNotificationCount, setMessagingNotificationCount] = useRecoilState(messagingAtom)
  const NotificationCount = useRecoilValue(notificationsAtom)

  // showing the total count
  // using useMemo (new learning)

  // const totalNotificationCount = useMemo(() => {
  //   return networkNotificationCount + jobsNotificationCount + messagingNotificationCount + NotificationCount
  // },[networkNotificationCount, jobsNotificationCount, messagingNotificationCount, NotificationCount])

  // using selector approach
  const totalNotificationCount = useRecoilValue(totalNotificationSelector)

  return (
    <>
      <button>Home</button>
      <button>My Network ({networkNotificationCount >= 100 ? "99+" : networkNotificationCount })</button>
      <button>Jobs ( {jobsNotificationCount >= 100 ? "99+" : jobsNotificationCount }) </button>
      <button>Messages ( {messagingNotificationCount >= 100 ? "99+" : messagingNotificationCount })</button>
      <button>Notifications ( {NotificationCount >= 100 ? "99+" : NotificationCount })</button>
      <button>Me({totalNotificationCount >= 100 ? "99+" : totalNotificationCount })</button>
      <br />
      <button onClick={() => { setMessagingNotificationCount( c => c + 1 )}}> increase message</button>
    </>
  )
}

export default App
