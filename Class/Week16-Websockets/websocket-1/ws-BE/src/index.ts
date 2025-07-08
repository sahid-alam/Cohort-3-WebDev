import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 })

// event handler and the
wss.on("connection", function(socket) {
    console.log("user connected")
    // setInterval(() => {
        
    //     socket.send("hi there," + Math.random())
    // }, 500);

    socket.on("message", (data: Buffer) => {
        const message = data.toString();
        console.log(message);
        console.log(message === "ping");

        if (message === "ping") {
            socket.send("pong");
        }
    })
})