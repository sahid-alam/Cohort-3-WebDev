import { useEffect } from 'react'
import './App.css'
import { RecoilRoot, useRecoilState, useSetRecoilState } from 'recoil';
import { todosAtomFamily } from './atoms';

function App() {

  return <RecoilRoot>
    <UpdaterComponent />
    <Todo id={1}/>
    <Todo id={2} />
    <Todo id={1}/>
    <Todo id={2} />

  </RecoilRoot>
}

// change the todo 2 in 5 seconds
// what does this tell you
// if you ever called todosAtomFamily with some inputs(here 2), if the inputs are same here ( in below 2 fns) and in the app return , then this will return you the 
function UpdaterComponent () {
  const updateTodo = useSetRecoilState(todosAtomFamily(2))

  useEffect(() => {
    setTimeout(() => {
      updateTodo({
        id: 2,
        title: "new todoooo",
        description: "done theee tdoooo"
      })
    }, 5000);
  }, [])

  return <>
  </>
}

function Todo({id}) {
   const [todo, setTodo] = useRecoilState(todosAtomFamily(id));

  return (
    <>
      {todo.title}
      {todo.description}
      <br />
    </>
  )
}

export default App