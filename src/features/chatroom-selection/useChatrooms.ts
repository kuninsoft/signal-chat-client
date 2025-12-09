import { useEffect, useState } from "react";

export function useChatrooms() {
    const [chatrooms, setChatrooms] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("http://localhost:5047/rooms")
            .then(response => response.json())
            .then(data => setChatrooms(data as string[]))
            .catch(reason => console.error(reason))
            .finally(() => setLoading(false));
    }, []);

    return { chatrooms, loading };
}