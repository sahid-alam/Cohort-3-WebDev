
import './App.css'
import { RecoilRoot, useRecoilStateLoadable, useRecoilValueLoadable, useRecoilValue } from 'recoil';
import { todosAtomFamily } from './atoms';
import { Suspense } from 'react'

// error boundary exist on class based component

function App() {
  return <RecoilRoot>
    <Suspense fallback={"Loaading..."}>  
      {/* sunspense won't trigger if used useRecoilStateLoadable, will  work if used useRecoilValue */}
    <Todo id={1}/>
    <hr />
    <Todo id={2} />
    </Suspense>
  </RecoilRoot>
}

function Todo({id}) {
   const [todo, setTodo] = useRecoilStateLoadable(todosAtomFamily(id));
  //  const todos = useRecoilValueLoadable(todosAtomFamily(id)); 
  //  if only need the value tehn use useRecoilValueLoadable

   // useRecoilStateLoadable
   // using this, this todo is no longer  your set of todos
   // it is an object which has a few things
   /* {
        contents
        state : reperesents whether or not the fecth resolved or not
  
   } */

   console.log(todo.state)

   if (todo.state === "loading") { // state will be eitehr loading or hasValue or hasError
      return <div>loading..</div>
   } else if ( todo.state === "hasValue") {
      return (
        <>
          {`todo ${todo.contents.id}`}
          <br />
          {todo.contents.title}
          <br />
          {"completed : "}
          {todo.contents.completed ? "true" :  "false"}
          <br />
        </>
      )
   } else if ( todo.state == "hasError") {
    return <div>
        Error while importing the todos form backend
    </div>
   }

   
   
}

export default App