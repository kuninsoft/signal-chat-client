export type UserMessage = {
    kind: "user";
    username: string;
    message: string;
}

export type RoomEvent = {
    kind: "event";
    username: string;
    eventType: "Joined" | "Left";
}

export type Message = UserMessage | RoomEvent;