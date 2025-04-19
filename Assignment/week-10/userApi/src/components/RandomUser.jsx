import React, { useEffect, useState } from 'react'
import './RandomUser.css';
import axios from 'axios';

const RandomUser = () => {
  const [ users, setUsers ] = useState([]);
  const [ page, setPage ] = useState(1);
  const [ loading , setLoading ] = useState(false)
  const [ error, setError ] = useState(null)

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true)
      try {
        const response = await axios.get(`https://randomuser.me/api/?page=${page}&results=5`)
        console.log(response.data)
        setUsers((prevUsers)=> [...prevUsers, ...response.data.results] )
      } catch (error) {
        setError('Failed to fetch users. Please try again later.')
        console.error("Error fetching users", error);
      }
      setLoading(false)
    }
    fetchUsers() //call it
  },[page]) // runs every time 'page' changes

  const loadMoreUsers = () => {
    setPage((prevPage) =>  prevPage + 1)
  }



  return (
    <div className='random-user-container'>
      <h1>Random Users </h1>
      <div className='users-list'>
        {/* cards */}
        {users.map( ( user ) => (
          <div key={user.login.uuid} className='user-card'>
            <img src={user.picture.medium} alt={`${user.name.first} ${user.name.last}`} className='user-image' />
            <h2>{`${user.name.first} ${user.name.last}`}</h2>
            <p>{user.email}</p>
          </div>
        ))}
      </div>
      {loading && <p className='loading-text'>Loading...</p>}
      {error && <p className="error-text">{error}</p>}
      <button 
        className='load-more-button' 
        onClick={loadMoreUsers}
        disabled={loading} // Disable button while loading
      >
        Load more users
      </button>
    </div>
  )
}

export default RandomUser