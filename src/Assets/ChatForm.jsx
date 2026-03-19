import { useRef } from "react";

const ChatForm = ({setChatHistory}) => {

    const inputRef = useRef();


    const handleFormSubmit = (e) => {
        e.preventDefault();
        const userMessage = inputRef.current.value.trim();
        if(!userMessage) return;

        // Update history with the user messages.
        setChatHistory((history) => [...history, {role: "user", text: userMessage}]);

        inputRef.current.value = '';
    }

    return (
            <form action="" className="chat-form" onSubmit={handleFormSubmit}>
                <input ref={inputRef} type="text" placeholder='Enter Message' className="message-input" required />
                <button className="material-symbols-rounded">arrow_upward</button>
            </form>
    )
}

export default ChatForm