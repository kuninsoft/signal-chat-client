import { useState } from "react";
import ChatroomCreationModal from "./ChatroomCreationModal";
import { useChatrooms } from "./useChatrooms";

import '../../styles/chatroom-selection.scss';

interface ChatroomSelectionProps {
    username: string;
    onComplete: (chatroom: string) => void;
}

export default function ChatroomSelection({ username, onComplete }: ChatroomSelectionProps) {
    const [chatroom, setChatroom] = useState<string>('');
    const [showModal, setShowModal] = useState<boolean>(false);

    const { chatrooms } = useChatrooms();

    return (
        <div className="chatroom-selection">
            <section className="selection-header">
                <h2>Hello, {username}!</h2>
                <h3>Choose a chatroom or create one</h3>
            </section>

            <select id="room-select" value={chatroom} onChange={(e) => setChatroom(e.target.value)}>
                <option value="">{chatrooms.length > 0 ? "Select one" : "No rooms — create one"}</option>
                {
                    chatrooms.map((room) => <option key={room} value={room}>{room}</option>)
                }
            </select>

            <div className="btn-wrapper">
                <button onClick={() => onComplete(chatroom!)} disabled={!chatroom}>
                    Join
                </button>

                <button className="secondary" onClick={() => setShowModal(true)}>
                    Create
                </button>
            </div>

            { showModal &&
                <ChatroomCreationModal 
                    onComplete={(chatroom) =>{
                        setShowModal(false);
                        onComplete(chatroom);
                    }} 
                    onCancel={() => {setShowModal(false)}} />
            }
        </div>
    );
}
