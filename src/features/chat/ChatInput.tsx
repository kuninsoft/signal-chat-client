interface ChatInputProps {
    value: string;
    onChange: (value: string) => void;
    onSend: () => void;
}

export default function ChatInput({ value, onChange, onSend }: ChatInputProps) {
    return (
        <div className="chat-input">
            <input type="text" value={value} onChange={e => onChange(e.target.value)} />
            <button disabled={!value} onClick={onSend}>
                Send
            </button>
        </div>
    );
}