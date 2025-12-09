import { useState } from 'react';
import { useChatConnection } from './useChatConnection';
import MessageList from './MessageList';
import ChatInput from './ChatInput';

import '../../styles/chat.scss';

interface ChatComponentProps {
    username: string;
    chatroom: string;
    onLeave: () => void;
}

export default function ChatComponent({ username, chatroom, onLeave }: ChatComponentProps) {
    const [messageText, setMessageText] = useState<string>('');
    const { messages, sendMessage } = useChatConnection(username, chatroom);

    return (
        <div className="chat-component">
            <section className="chat-header">
                <h2>#<span>{chatroom}</span></h2>
                <button id="leave-btn" className="secondary" onClick={onLeave}>Leave</button>
            </section>

            <MessageList messages={messages} />

            <ChatInput value={messageText} 
                onChange={setMessageText} 
                onSend={() => {
                    sendMessage(messageText);
                    setMessageText('');
                }} />
        </div>
    );
}