import React, { use } from "react";
import { useEffect, useRef, useState } from "react";

export function Chat() {
    const [ Message, setMessages ] = useState(["Hello! How are you ?"])
    const chatBoxRef = useRef(null);

    // Function to simulate adding new messages
    function addMessage(){
        setMessages((prevMessages) => [...prevMessages, "New message!"])
    }

    // Scroll to the bottom whenever a new message is added
    useEffect(()=>{
        chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight
        // new learning
        // The Element.scrollHeight read-only property is a measurement of the height of an element's content, including content not visible on the screen due to overflow.
        // The Element.scrollTop property gets or sets the number of pixels by which an element's content is scrolled from its top edge.


        //chat gpt improvement
        // const chatBox = chatBoxRef.current;

        // if (!chatBox) return;

        // // Check if the user is near the bottom before adding a new message
        // const isAtBottom =
        // chatBox.scrollHeight - chatBox.clientHeight - chatBox.scrollTop < 10;

        // if (isAtBottom) {
        // chatBox.scrollTo({ top: chatBox.scrollHeight, behavior: "smooth" });
        // }
    }, [Message]);



    return <div>
        <div ref={chatBoxRef}
            style={{ height: "200px", overflowY: "scroll", border: "1px solid black" }}>
            {/* Message */}
            {Message.map((msg, index) => (
                <div key={index}>{msg}</div>
            ))}
        </div>
        <button onClick={addMessage}>Add Message</button>
    </div>
}

