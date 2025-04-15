// jsx file also work

import { useEffect, useState } from "react"

export function usePostTitle() {

    const [post, setPost ] = useState({})

    async function getPost() {
        const reponse = await fetch("https://jsonplaceholder.typicode.com/posts/1")
        const json = await reponse.json()
        setPost(json)
    }
    // in react you can't make useEffect's first argument as async, so put the fetch logic to a separate async function
    useEffect( () => {
        getPost();
    }, [])

    return post.title

}

// useFetch hook that takes url as parameter

export function useFetch(url) {
    const [ finalData, setFinalData ] = useState({})
    const [ loading, setLoading ] = useState(false)
    console.log(loading)

    async function getDetails() {

        setLoading(true)
        console.log(loading)

        const reponse = await fetch(url);
        const json = await reponse.json();
        setFinalData(json)

        setLoading(false)
        console.log(loading)
    }
    useEffect( ()=> {
        getDetails();
    },[url])

    // here returning the final data as a object 
    // so that can be destructure in app.jsx
    return {
        finalData, loading
    }
}