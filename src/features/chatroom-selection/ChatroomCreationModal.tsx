import { useState } from "react";

interface ChatroomCreationModalProps {
    onCancel: () => void;
    onComplete: (chatroom: string) => void;
}

export default function ChatroomCreationModal({onComplete, onCancel}: ChatroomCreationModalProps) {
    const [chatroom, setChatroom] = useState<string>('');

    return (
        <div className="create-chatroom-modal">
            <div className="modal-content">
                <h3>Create new room</h3>

                <input id="room-input" 
                   type="text" 
                   placeholder="Room name"
                   value={chatroom} 
                   onChange={(e) => setChatroom(e.target.value)} />

                <div className="btn-wrapper">
                    <button id="cancel-btn" className="secondary" onClick={() => onCancel()}>
                        Cancel
                    </button>

                    <button id="create-btn" onClick={() => onComplete(chatroom!)} disabled={!chatroom}>
                        Create
                    </button>
                </div>
            </div>
        </div>
    );
}