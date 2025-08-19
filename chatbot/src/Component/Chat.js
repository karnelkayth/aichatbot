import React from 'react'
import '../Style/Chat.css'
import AiResult from './AiResult'
import AiAsk from './AiAsk'

const Chat = () => {
    return (
        <div className='top-chatbot'>
            <div className='child-chatbot'>
                <AiAsk />
            </div>
        </div>
    )
}

export default Chat
