import { useRef } from "react";

const ChatForm = ({chatHistory, setChatHistory, generateBotResponse}) => {

    const inputRef = useRef();


    const handleFormSubmit = (e) => {
        e.preventDefault();
        const userMessage = inputRef.current.value.trim();
        if(!userMessage) return;

        // Update history with the user messages.
        setChatHistory((history) => [...history, {role: "user", text: userMessage}]);

       //Delay response.
       setTimeout(() => {

        //Add thinking messag...
        setChatHistory((History) => [...History, {role: "model", text: "Thinking."}]);

        //Generate bot response..

        generateBotResponse([...chatHistory, {role: "user", text: userMessage}]); 
       }, 600);

        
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