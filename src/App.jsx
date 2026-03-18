import ChatbotIcon from './Assets/ChatbotIcon'

const App = () => {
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

          {/* Bot message. */}
            <div className="message bot-message">
              <ChatbotIcon />
              <p className="message-text">
                Hello! I'm your AI chatbot. How can I assist you today?
              </p>
            </div>

          {/* User Message */}
            <div className="message user-message">
              <p className="message-text">
                There are a couple of things I need help with...
              </p>
            </div>

        </div>


            {/* Chat Footer */}
            <div className="chat-footer">
              <form action="" className="chat-form">
                <input type="text" placeholder='Enter Message' className="message-input" required />
                <button className="material-symbols-rounded">arrow_upward</button>
              </form>
            </div>

      </div>
    </div>
  )
}

export default App