import { atomFamily, selectorFamily } from "recoil";
import axios from "axios";

export const todosAtomFamily = atomFamily({
  key: 'todosAtomFamily',
  default: selectorFamily({
    key: "todoSelectorFamily",
    get: (id) => async ({get}) => {
        console.log(id)
      const res = await axios.get(`https://jsonplaceholder.typicode.com/todos/${id}`);
      return res.data;
    },
  })
});

// the atom code is slightly diff then the prevous one
// cause atom/atomfamily can not hvae async function but selectors do

// here get is a fn which returns an async fn which returns the todo.data

// easier syntax for the get funciton
// get: function (id) {
//     return async function ({ get }) {
//         const res = await axios.get(`https://sum-server.100xdevs.com/todo?id=${id}`);
//         return res.data.todo;
//     }
// }