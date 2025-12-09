import { useState } from "react";

interface ChatroomCreationModalProps {
    onCancel: () => void;
    onComplete: (chatroom: string) => void;
}

export default function ChatroomCreationModal({onComplete, onCancel}: ChatroomCreationModalProps) {
    const [chatroom, setChatroom] = useState<string>('');

    return (
        <div className="create-chat-modal">
            <input type="text" value={chatroom} onChange={(e) => setChatroom(e.target.value)} />

            <button id="cancel-btn" onClick={() => onCancel()}>&times;</button>
            <button id="create-btn" onClick={() => onComplete(chatroom!)} disabled={!chatroom}>Create</button>
        </div>
    );
}