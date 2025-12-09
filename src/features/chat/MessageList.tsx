import type { Message } from "./message-types";

export default function MessageList({ messages }: { messages: Message[] }) {
    return (
        <div id="msg-root">
            {messages.map((m, i) =>
                m.kind === "event" ? (
                    <p key={i} className="room-msg">
                        {m.eventType === "Joined"
                            ? `${m.username} joined`
                            : `${m.username} left`}
                    </p>
                ) : (
                    <p key={i} className="user-msg">
                        {m.username}: {m.message}
                    </p>
                )
            )}
        </div>
    );
}