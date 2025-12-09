import { useState } from "react";
import UsernameSelection from "../features/username-selection/UsernameSelection";
import ChatroomSelection from "../features/chatroom-selection/ChatroomSelection";
import ChatComponent from "../features/chat/ChatComponent";

type ChatState = "username" | "chat-select" | "chat";

export default function SectionRoot() {
    const [chatState, setChatState] = useState<ChatState>("username");

    const [username, setUsername] = useState<string>('');
    const [chatroom, setChatroom] = useState<string>('');
 
    return (
        <>
            {
                chatState === "username" &&
                <UsernameSelection onComplete={
                    (username) => {
                        setUsername(username);
                        setChatState("chat-select");
                    }} />
            }
            {
                chatState === "chat-select" && !!username &&
                <ChatroomSelection 
                    username={username} 
                    onComplete={(chatroom) => {
                        setChatroom(chatroom);
                        setChatState("chat");
                    }}/>
            }
            {
                chatState === "chat" && !!username && !!chatState &&
                <ChatComponent username={username} chatroom={chatroom} 
                onLeave={() => {
                    setChatroom('');
                    setChatState("chat-select");
                }} />
            }
        </>
    );
}