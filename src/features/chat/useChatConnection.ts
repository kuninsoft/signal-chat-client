import * as signalR from '@microsoft/signalr';
import { useEffect, useState, useCallback } from "react";
import type { Message, RoomEvent, UserMessage } from "./message-types";

export function useChatConnection(username: string, chatroom: string) {
    const [connection, setConnection] = useState<signalR.HubConnection | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);

    useEffect(() => {
        const conn = new signalR.HubConnectionBuilder()
            .withUrl("http://localhost:5047/chat")
            .build();

        conn.on("OnRoomEvent", (event: RoomEvent) => {
            setMessages((prev) => [...prev, {...event, kind:"event"} ]);
        })

        conn.on("ReceiveMessage", (message: UserMessage) => {
            setMessages((prev) => [...prev, {...message, kind:"user"} ]);
        })

        conn.start()
            .then(() => conn.invoke("JoinRoom", { username, chatroom }))
            .catch(console.error);

        setConnection(conn);

        return () => {
            conn.invoke("LeaveRoom", { username, chatroom }).catch(() => {});
            conn.stop();
        };
    }, [username, chatroom]);

    const sendMessage = useCallback(
        (text: string) =>
            connection?.invoke("SendMessage", {
                username,
                chatroom,
                message: text,
            }),
        [connection, username, chatroom]
    );

    return { messages, sendMessage };
}