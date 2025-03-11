// You have to create a middleware for rate limiting a users request based on their username passed in the header
const express = require('express');
const app = express();

// Your task is to create a global middleware (app.use) which will
// rate limit the requests from a user to only 5 request per second
// If a user sends more than 5 requests in a single second, the server
// should block them with a 404.
// User will be sending in their user id in the header as 'user-id'
// You have been given a numberOfRequestsForUser object to start off with which
// clears every one second

// Store the interval ID so we can clear it in tests
let resetInterval;
let numberOfRequestsForUser = {};

app.use((req, res, next)=> {
  const userID = req.header('user-id');

  if(!userID){
    return res.status(400).json({error: "user-id is required"})
  }
  // Current second timestamp
  const currentTime = Math.floor(Date.now()/1000) //learned from solution

  if(!numberOfRequestsForUser[userID]){
    numberOfRequestsForUser[userID] = {count: 0, lastRequestTime: currentTime}
  }
  const userData = numberOfRequestsForUser[userID];
  
  if(currentTime === userData.lastRequestTime){
    userData.count ++;
  } else {
    userData.count = 1;
    userData.lastRequestTime = currentTime;
  }

  if(userData.count>5){
    return res.status(404).json({error: 'Too many requests'})
  }

  next();
})

// Reset the numberOfRequestsForUser every second
resetInterval = setInterval(() => {
    numberOfRequestsForUser = {};
}, 1000)


app.get('/user', function(req, res) {
  res.status(200).json({ name: 'john' });
});

app.post('/user', function(req, res) {
  res.status(200).json({ msg: 'created dummy user' });
});

// Expose the interval to clear it in tests
app.resetInterval = resetInterval;

module.exports = app;