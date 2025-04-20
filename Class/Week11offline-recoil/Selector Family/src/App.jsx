
import './App.css'
import { RecoilRoot, useRecoilState } from 'recoil';
import { todosAtomFamily } from './atoms';

function App() {
  return <RecoilRoot>
    <Todo id={1}/>
    <hr />
    <Todo id={2} />
    <hr />
    <Todo id={3} />

  </RecoilRoot>
}

function Todo({id}) {

   const [todo, setTodo] = useRecoilState(todosAtomFamily(id));

  return (
    <>
      {`todo ${todo.id}`}
      <br />
      {todo.title}
      <br />
      {"completed : "}
      {todo.completed ? "true" :  "false"}
      <br />
    </>
  )
}

export default App