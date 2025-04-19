import express from 'express'
import cors from 'cors'

const app = express();
app.use(cors());

// Helper function to generate a random integer between min and max (inclusive)
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

app.get("/notification", (req, res) => {
    const data = {
        network: getRandomInt(0, 100),
        jobs: getRandomInt(0, 100),
        messaging: getRandomInt(0, 100),
        notifications: getRandomInt(0, 100)
    };

    res.json(data);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
