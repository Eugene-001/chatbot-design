import React, { useState } from 'react'
import ChatbotIcon from './Assets/ChatbotIcon'
import ChatForm from './Assets/ChatForm'
import ChatMessage from './Assets/ChatMessage'

const App = () => {

  const [chatHistory, setChatHistory] = useState([]);


  return (
    <div className="Container">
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

        <div className="chat-body">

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
              <ChatForm  setChatHistory = {setChatHistory}/>
            </div>

      </div>
    </div>
  )
}

export default App