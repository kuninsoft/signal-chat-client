import type { Message } from "./message-types";

export default function MessageList({ messages }: { messages: Message[] }) {
    return (
        <div className="msg-root">
            {messages.map((m, i) =>
                m.kind === "event" ? (
                    <p key={i} className="room-msg">
                        {m.eventType === "Joined"
                            ? <><span className="event-user">{m.username}</span> joined the room</>
                            : <><span className="event-user">{m.username}</span> left the room</> }
                    </p>
                ) : (
                    <p key={i} className="user-msg">
                        <span className="msg-username">{m.username}</span>: {m.message}
                    </p>
                )
            )}
        </div>
    );
}