import { useState } from "react";

interface UsernameSelectionProps {
    onComplete: (username: string) => void;
}

export default function UsernameSelection({ onComplete }: UsernameSelectionProps) {
    const [username, setUsername] = useState<string>('');
    
    return (
        <div className="username-selection">
            <h2>Pick a username:</h2>

            <input type="text" 
                   name="username" 
                   value={username}
                   onChange={(e) => setUsername(e.target.value)} />

            <button onClick={() => onComplete(username!)} 
                    disabled={!username}>
                Let's Go
            </button>
        </div>
    );
}