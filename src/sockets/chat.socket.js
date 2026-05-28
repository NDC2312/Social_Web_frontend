import { toast } from 'react-toastify';
import { getSocket } from '../config/socket';

export const joinChatRoom = (roomId) => {
    const socket = getSocket();

    if (!socket || !roomId) return;

    socket.emit('CLIENT_JOIN_ROOM', roomId);
};

export const sendChatMessage = ({ roomChatId, content, images = [] }) => {
    const socket = getSocket();

    if (!socket) {
        toast.error('Socket chưa kết nối');
        return;
    }

    socket.emit('CLIENT_SEND_MESSAGE', {
        roomChatId,
        content,
        images,
    });
};

export const startTyping = (roomChatId) => {
    const socket = getSocket();

    if (!socket || !roomChatId) return;

    socket.emit('CLIENT_TYPING_START', {
        room_chat_id: roomChatId,
    });
};

export const stopTyping = (roomChatId) => {
    const socket = getSocket();

    if (!socket || !roomChatId) return;

    socket.emit('CLIENT_TYPING_STOP', {
        room_chat_id: roomChatId,
    });
};

export const registerChatSocketEvents = ({
    onReceiveMessage,
    onTypingStart,
    onTypingStop,
    onChatListUpdated,
    onChatError,
} = {}) => {
    const socket = getSocket();

    if (!socket) {
        console.log('Socket chưa được connect');
        return;
    }

    socket.off('SERVER_RETURN_MESSAGE');
    socket.off('SERVER_TYPING_START');
    socket.off('SERVER_TYPING_STOP');
    socket.off('SERVER_CHAT_LIST_UPDATED');
    socket.off('SERVER_CHAT_ERROR');

    socket.on('SERVER_RETURN_MESSAGE', (data) => {
        console.log('SERVER_RETURN_MESSAGE:', data);

        if (onReceiveMessage) {
            onReceiveMessage(data);
        }
    });

    socket.on('SERVER_TYPING_START', (data) => {
        console.log('SERVER_TYPING_START:', data);

        if (onTypingStart) {
            onTypingStart(data);
        }
    });

    socket.on('SERVER_TYPING_STOP', (data) => {
        console.log('SERVER_TYPING_STOP:', data);

        if (onTypingStop) {
            onTypingStop(data);
        }
    });

    socket.on('SERVER_CHAT_LIST_UPDATED', (data) => {
        console.log('SERVER_CHAT_LIST_UPDATED:', data);

        if (onChatListUpdated) {
            onChatListUpdated(data);
        }
    });

    socket.on('SERVER_CHAT_ERROR', (data) => {
        console.log('SERVER_CHAT_ERROR:', data);

        toast.error(data?.message || 'Có lỗi chat xảy ra');

        if (onChatError) {
            onChatError(data);
        }
    });
};

export const unregisterChatSocketEvents = () => {
    const socket = getSocket();

    if (!socket) return;

    socket.off('SERVER_RETURN_MESSAGE');
    socket.off('SERVER_TYPING_START');
    socket.off('SERVER_TYPING_STOP');
    socket.off('SERVER_CHAT_LIST_UPDATED');
    socket.off('SERVER_CHAT_ERROR');
};
