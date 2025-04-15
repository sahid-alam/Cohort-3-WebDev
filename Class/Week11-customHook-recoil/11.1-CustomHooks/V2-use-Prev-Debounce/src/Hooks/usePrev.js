import { useEffect, useRef } from "react"

export const usePrev = (value) => {
    const ref = useRef("Undefined"); // initialized with undefined => then it get returned => then the effect will run
    // understad with logs
    console.log("1. re-render happened with new value ", value)

    useEffect( () => {
        console.log("3. updated the ref to be ",value)
        ref.current = value
        console.log("4. updated ref ", ref.current)
    }, [value])

    console.log("2. returned ", ref.current)
    return ref.current
}

// IMPORTANT //
// to understand this, you should know one property of react that is,
// it returns first, effect gets called later.