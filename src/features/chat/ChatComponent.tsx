import { useState } from 'react';
import { useChatConnection } from './useChatConnection';
import MessageList from './MessageList';
import ChatInput from './ChatInput';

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
            <MessageList messages={messages} />

            <ChatInput value={messageText} 
                onChange={setMessageText} 
                onSend={() => {
                    sendMessage(messageText);
                    setMessageText('');
                }} />

            <button id="leave-btn" onClick={onLeave}>Leave</button>
        </div>
    );
}