import { atom, selector } from 'recoil'

export const CounterAtom = atom({
    default: 0,
    key: "counter"
})

// creat a selector

export const evenSelector = selector({
    key: "isEvenSelector",

    // the other input is not default, we can't give it a value, it will take it's value from an atom
    // it's value is derived for an atom
    // so, the 2nd input will be a key called get which is a function, which get another key called "get" as an input
    //
    get: ( { get }) => {
        // connect the evenselector to counter atom
        const currentCount = get(CounterAtom);

        return currentCount  % 2 == 0
    }
})