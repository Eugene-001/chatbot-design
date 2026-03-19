import React, { useEffect, useRef, useState } from 'react'
import ChatbotIcon from './Assets/ChatbotIcon'
import ChatForm from './Assets/ChatForm'
import ChatMessage from './Assets/ChatMessage'

const App = () => {

  const [chatHistory, setChatHistory] = useState([]);
  const [showChatbot, setShowChatbot] = useState(false);
  const chatBodyRef = useRef();

  const generateBotResponse = async (history) => {
    const updateHistory = (text) => {
      setChatHistory(prev => [...prev.filter(msg => msg.text !== "Thinking." ), {role: "model", text}])
    }




    //Format chat history to match API requirements..
    history = history.map(({role, text}) => ({role, parts: [{text}]})) 

    const reponseOptions = {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({contents: history})
    } 
    
    try {
      const response = await fetch(import.meta.env.VITE_API_URL, reponseOptions);
      const data = await response.json();
      if(!response.ok) throw new Error(data.error.message || "Something went wrong while fetching,...!")

      const apiResponse = data.candidates[0].content.parts[0].text.trim();
      updateHistory(apiResponse);

    } catch (error){
      console.log(error);
    }
  }

  useEffect(() => {
    chatBodyRef.current.scrollTo({top: chatBodyRef.current.scrollHeight, behavior: "smooth"})
  }, [chatHistory]);

  return (
    <div className={`container ${showChatbot ? 'show-chatbot' : ""}`}>
      <button onClick={() => setShowChatbot(prev => !prev)} id="chatbot-toggler">
        <span className="material-symbols-rounded">mode_comment</span>
        <span className="material-symbols-rounded">close</span>
      </button>
      <div className="chatbot-Popup">

         {/*Chat Bot Header Section.*/}
        <div className="chat-header">
          <div className="header-info">
            <ChatbotIcon />
            <h2 className="logo-text">
              Chatbot
            </h2>
          </div>
            <button className="material-symbols-rounded">
              keyboard_arrow_down
            </button>
        </div>

        {/**Chat Bot Body Section.*/}

        <div ref={chatBodyRef} className="chat-body">

            <div className="message bot-message">
              <ChatbotIcon />
              <p className="message-text">
                Hello! I'm your AI chatbot. How can I assist you today?
              </p>
            </div>

            {chatHistory.map((chat, index) => (
              <ChatMessage key={index} chat={chat}/>
            ))}

            
        </div>


            {/* Chat Footer */}
            <div className="chat-footer">
              <ChatForm chatHistory={chatHistory} setChatHistory={setChatHistory} generateBotResponse={generateBotResponse}/>
            </div>

      </div>
    </div>
  )
}

export default App