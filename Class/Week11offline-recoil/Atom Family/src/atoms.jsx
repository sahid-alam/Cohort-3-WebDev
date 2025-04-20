import { atomFamily } from "recoil";
import { TODOS } from "./todos";

export const todosAtomFamily = atomFamily({
  key: 'todosAtomFamily',
  default: ( id ) => {
    return TODOS.find(x => x.id === id)
  },
});
// here the default value is function, takes id as in input
// atomFamily allows to create multiple atom dynamically,,
// atomFamily returns a function that returns writeable recoil atom


// if you make an atom which default value will be the TODOS array,
// then the downside is that even if one todo changes,  all the todos will re render  becuase they all are depends on todoatom
// but for atomfamily even if a perticular todo changes then only the respective atom will re render not all the atom family