import { useState } from "react";
import '../../styles/username-selection.scss'

interface UsernameSelectionProps {
    onComplete: (username: string) => void;
}

export default function UsernameSelection({ onComplete }: UsernameSelectionProps) {
    const [username, setUsername] = useState<string>('');
    
    return (
        <div className="username-selection">
            <h2>Pick a username:</h2>

            <input type="text" 
                   id="username-input" 
                   value={username}
                   onChange={(e) => setUsername(e.target.value)} />

            <button id="username-btn"
                    onClick={() => onComplete(username!)} 
                    disabled={!username}>
                Let's Go
            </button>
        </div>
    );
}