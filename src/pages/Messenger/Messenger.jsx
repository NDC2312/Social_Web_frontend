import { useEffect, useMemo, useRef, useState } from 'react';
import {
    Image as ImageIcon,
    MessageCircle,
    MoreHorizontal,
    Search,
    Send,
    Smile,
    UserRound,
    UsersRound,
} from 'lucide-react';
import { useSelector } from 'react-redux';

import {
    getChatRooms,
    getMessagesByRoom,
    explainMessageWithAI,
    generateRoomThemeWithAI,
} from '../../services/chatServices';
import {
    joinChatRoom,
    registerChatSocketEvents,
    sendChatMessage,
    startTyping,
    stopTyping,
    unregisterChatSocketEvents,
} from '../../sockets/chat.socket';
import { useSearchParams } from 'react-router-dom';

function Messenger() {
    const currentUser = useSelector((state) => state.user?.infoUser);

    const [rooms, setRooms] = useState([]);
    const [selectedRoom, setSelectedRoom] = useState(null);
    const [messages, setMessages] = useState([]);

    const [searchKeyword, setSearchKeyword] = useState('');
    const [messageText, setMessageText] = useState('');
    const [loadingRooms, setLoadingRooms] = useState(false);
    const [loadingMessages, setLoadingMessages] = useState(false);
    const [typingUsers, setTypingUsers] = useState({});
    const [hasAutoSelectedRoom, setHasAutoSelectedRoom] = useState(false);
    const [searchParams] = useSearchParams();

    const [aiExplanation, setAiExplanation] = useState(null);
    const [explainingMessageId, setExplainingMessageId] = useState(null);

    const [openThemeBox, setOpenThemeBox] = useState(false);
    const [themePrompt, setThemePrompt] = useState('');
    const [generatingTheme, setGeneratingTheme] = useState(false);
    const [themeMessage, setThemeMessage] = useState('');

    const roomIdFromUrl = searchParams.get('roomId');
    const bottomRef = useRef(null);
    const typingTimerRef = useRef(null);

    const selectedRoomId = selectedRoom?._id || selectedRoom?.roomId;
    const roomTheme = selectedRoom?.themeConfig || {};
    const hasAITheme = Boolean(roomTheme?.generatedByAI);

    const chatShellStyle = hasAITheme
        ? {
              background: `linear-gradient(135deg, ${roomTheme.background}, ${roomTheme.headerBackground})`,
          }
        : {};

    const chatHeaderStyle = hasAITheme
        ? {
              backgroundColor: roomTheme.headerBackground,
              color: roomTheme.textOther,
              borderColor: 'rgba(255,255,255,0.12)',
          }
        : {};

    const chatBodyStyle = hasAITheme
        ? {
              background: `radial-gradient(circle at top left, ${roomTheme.bubbleMe}33, transparent 35%), ${roomTheme.background}`,
          }
        : {};

    const chatFooterStyle = hasAITheme
        ? {
              backgroundColor: roomTheme.headerBackground,
              borderColor: 'rgba(255,255,255,0.12)',
          }
        : {};

    const chatInputBoxStyle = hasAITheme
        ? {
              backgroundColor: 'rgba(255,255,255,0.08)',
              borderColor: 'rgba(255,255,255,0.14)',
              color: roomTheme.textOther,
          }
        : {};

    const myMessageStyle = hasAITheme
        ? {
              backgroundColor: roomTheme.bubbleMe,
              color: roomTheme.textMe,
              boxShadow: `0 10px 24px ${roomTheme.bubbleMe}33`,
          }
        : {};

    const otherMessageStyle = hasAITheme
        ? {
              backgroundColor: roomTheme.bubbleOther,
              color: roomTheme.textOther,
              borderColor: 'rgba(255,255,255,0.16)',
          }
        : {};

    const otherUser = useMemo(() => {
        if (!selectedRoom || !currentUser?._id) return null;

        return selectedRoom.members?.find((member) => member?.user?._id !== currentUser._id)?.user;
    }, [selectedRoom, currentUser?._id]);

    const selectedRoomDisplay = useMemo(() => {
        if (!selectedRoom) return null;

        if (selectedRoom.typeRoom === 'group') {
            return {
                name: selectedRoom.title || 'Nhóm chat',
                avatar: selectedRoom.avatar || '',
                sub: `${selectedRoom.members?.length || 0} thành viên`,
                isOnline: false,
                isGroup: true,
            };
        }

        return {
            name: otherUser?.fullName || 'Người dùng',
            avatar: otherUser?.avatar || '',
            sub: otherUser?.isOnline ? 'Đang hoạt động' : formatLastActive(otherUser?.lastActiveAt),
            isOnline: otherUser?.isOnline,
            isGroup: false,
        };
    }, [selectedRoom, otherUser]);

    const filteredRooms = useMemo(() => {
        const keyword = searchKeyword.trim().toLowerCase();

        if (!keyword) return rooms;

        return rooms.filter((room) => {
            const display = getRoomDisplay(room);

            return display.name.toLowerCase().includes(keyword);
        });
    }, [rooms, searchKeyword, currentUser?._id]);

    function normalizeRoomList(data) {
        if (Array.isArray(data)) return data;
        if (Array.isArray(data?.data)) return data.data;
        return [];
    }

    function normalizeMessageList(data) {
        if (Array.isArray(data)) return data;
        if (Array.isArray(data?.messages)) return data.messages;
        if (Array.isArray(data?.data?.messages)) return data.data.messages;
        return [];
    }

    function getRoomId(room) {
        return room?._id || room?.roomId;
    }

    function getMessageRoomId(message) {
        return message?.room_chat_id?._id || message?.room_chat_id || message?.roomChatId;
    }

    function getSenderId(message) {
        return message?.user_id?._id || message?.user_id || message?.sender?._id || message?.sender;
    }

    function formatTime(value) {
        if (!value) return '';

        const date = new Date(value);

        if (Number.isNaN(date.getTime())) return '';

        return date.toLocaleTimeString('vi-VN', {
            hour: '2-digit',
            minute: '2-digit',
        });
    }

    function formatLastActive(value) {
        if (!value) return 'Ngoại tuyến';

        const date = new Date(value);

        if (Number.isNaN(date.getTime())) return 'Ngoại tuyến';

        return `Hoạt động lúc ${formatTime(value)}`;
    }
    function buildChatThemeStyles(theme) {
        const hasTheme = Boolean(theme?.generatedByAI);

        if (!hasTheme) {
            return {
                shell: {},
                header: {},
                body: {},
                footer: {},
                input: {},
                bubbleMe: {},
                bubbleOther: {},
            };
        }

        return {
            shell: {
                background: `linear-gradient(135deg, ${theme.background}, ${theme.headerBackground})`,
            },
            header: {
                backgroundColor: `${theme.headerBackground}F2`,
                color: theme.textOther,
                borderColor: 'rgba(255,255,255,0.12)',
            },
            body: {
                background: `radial-gradient(circle at top left, ${theme.bubbleMe}22, transparent 35%), ${theme.background}`,
            },
            footer: {
                backgroundColor: `${theme.headerBackground}F2`,
                borderColor: 'rgba(255,255,255,0.12)',
            },
            input: {
                backgroundColor: 'rgba(255,255,255,0.08)',
                borderColor: 'rgba(255,255,255,0.14)',
                color: theme.textOther,
            },
            bubbleMe: {
                backgroundColor: theme.bubbleMe,
                color: theme.textMe,
                boxShadow: `0 10px 24px ${theme.bubbleMe}33`,
            },
            bubbleOther: {
                backgroundColor: theme.bubbleOther,
                color: theme.textOther,
                borderColor: 'rgba(255,255,255,0.16)',
            },
        };
    }

    function getRoomDisplay(room) {
        if (room.typeRoom === 'group') {
            return {
                name: room.title || 'Nhóm chat',
                avatar: room.avatar || '',
                sub: `${room.members?.length || 0} thành viên`,
                isOnline: false,
                isGroup: true,
            };
        }

        const friend = room.members?.find((member) => member?.user?._id !== currentUser?._id)?.user;

        return {
            name: friend?.fullName || 'Người dùng',
            avatar: friend?.avatar || '',
            sub: friend?.isOnline ? 'Đang hoạt động' : formatLastActive(friend?.lastActiveAt),
            isOnline: friend?.isOnline,
            isGroup: false,
        };
    }

    function getLastMessageText(room, display) {
        const lastMessage = room.lastMessage;

        if (!lastMessage) return display.sub || 'Bắt đầu trò chuyện';

        if (lastMessage.type === 'image') return 'Đã gửi một hình ảnh';
        if (lastMessage.type === 'mixed') return lastMessage.content || 'Đã gửi hình ảnh';
        if (lastMessage.type === 'system') return lastMessage.content || 'Tin nhắn hệ thống';

        return lastMessage.content || display.sub || 'Bắt đầu trò chuyện';
    }

    function getTypingText(roomId) {
        const typing = typingUsers[roomId];

        if (!typing) return '';

        if (typing.userId === currentUser?._id) return '';

        return `${typing.fullName || 'Ai đó'} đang nhập...`;
    }

    const loadRooms = async () => {
        try {
            setLoadingRooms(true);

            const data = await getChatRooms();
            const roomList = normalizeRoomList(data);

            setRooms(roomList);

            if (!hasAutoSelectedRoom && !selectedRoom && roomList.length > 0) {
                const roomFromUrl = roomIdFromUrl ? roomList.find((room) => getRoomId(room) === roomIdFromUrl) : null;

                setSelectedRoom(roomFromUrl || roomList[0]);
                setHasAutoSelectedRoom(true);
            }
        } catch (error) {
            console.log('loadRooms error:', error);
        } finally {
            setLoadingRooms(false);
        }
    };

    const loadMessages = async (roomId) => {
        try {
            setLoadingMessages(true);

            const data = await getMessagesByRoom({
                roomId,
                page: 1,
                limit: 50,
            });

            setMessages(normalizeMessageList(data));
        } catch (error) {
            console.log('loadMessages error:', error);
        } finally {
            setLoadingMessages(false);
        }
    };

    const upsertRoomLastMessage = (message) => {
        setRooms((prev) => {
            const roomId = getMessageRoomId(message);

            const updatedRooms = prev.map((room) => {
                const currentRoomId = getRoomId(room);

                if (currentRoomId !== roomId) return room;

                const isCurrentRoom = selectedRoomId === roomId;
                const senderId = getSenderId(message);
                const isMine = senderId === currentUser?._id;

                return {
                    ...room,
                    currentUserRoomState: {
                        ...(room.currentUserRoomState || {}),
                        unreadCount: isCurrentRoom || isMine ? 0 : (room.currentUserRoomState?.unreadCount || 0) + 1,
                    },
                    lastMessage: {
                        message_id: message._id,
                        sender: senderId,
                        type: message.type || (message.images?.length ? 'mixed' : 'text'),
                        content: message.content || '',
                        imagesCount: message.images?.length || 0,
                        createdAt: message.createdAt || new Date().toISOString(),
                    },
                };
            });

            return updatedRooms.sort((a, b) => {
                const aTime = new Date(a.lastMessage?.createdAt || a.updatedAt || 0).getTime();
                const bTime = new Date(b.lastMessage?.createdAt || b.updatedAt || 0).getTime();

                return bTime - aTime;
            });
        });
    };

    useEffect(() => {
        loadRooms();
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            registerChatSocketEvents({
                onReceiveMessage: (message) => {
                    const messageRoomId = getMessageRoomId(message);

                    setMessages((prev) => {
                        const exists = prev.some((item) => item._id === message._id);

                        if (exists) return prev;
                        if (selectedRoomId && messageRoomId !== selectedRoomId) return prev;

                        return [...prev, message];
                    });

                    upsertRoomLastMessage(message);
                },

                onTypingStart: (data) => {
                    const roomId = data.room_chat_id || data.roomChatId;

                    if (!roomId) return;

                    setTypingUsers((prev) => ({
                        ...prev,
                        [roomId]: data,
                    }));
                },

                onTypingStop: (data) => {
                    const roomId = data.room_chat_id || data.roomChatId;

                    if (!roomId) return;

                    setTypingUsers((prev) => {
                        const next = { ...prev };
                        delete next[roomId];
                        return next;
                    });
                },

                onChatListUpdated: (data) => {
                    setRooms((prev) => {
                        const updatedRooms = prev.map((room) => {
                            const roomId = getRoomId(room);

                            if (roomId !== data.roomId) return room;

                            return {
                                ...room,
                                lastMessage: data.lastMessage,
                            };
                        });

                        return updatedRooms.sort((a, b) => {
                            const aTime = new Date(a.lastMessage?.createdAt || a.updatedAt || 0).getTime();
                            const bTime = new Date(b.lastMessage?.createdAt || b.updatedAt || 0).getTime();

                            return bTime - aTime;
                        });
                    });
                },
            });
        }, 300);

        return () => {
            clearTimeout(timer);
            unregisterChatSocketEvents();
        };
    }, [selectedRoomId, currentUser?._id]);

    useEffect(() => {
        if (!selectedRoomId) return;

        joinChatRoom(selectedRoomId);
        loadMessages(selectedRoomId);
    }, [selectedRoomId]);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: 'smooth',
        });
    }, [messages.length, selectedRoomId]);

    const handleSelectRoom = (room) => {
        const roomId = getRoomId(room);

        setSelectedRoom(room);
        setHasAutoSelectedRoom(true);

        setRooms((prev) =>
            prev.map((item) => {
                const currentRoomId = getRoomId(item);

                if (currentRoomId !== roomId) return item;

                return {
                    ...item,
                    currentUserRoomState: {
                        ...(item.currentUserRoomState || {}),
                        unreadCount: 0,
                        lastReadAt: new Date().toISOString(),
                    },
                };
            }),
        );
    };

    const handleChangeMessage = (e) => {
        const value = e.target.value;

        setMessageText(value);

        if (!selectedRoomId) return;

        startTyping(selectedRoomId);

        if (typingTimerRef.current) {
            clearTimeout(typingTimerRef.current);
        }

        typingTimerRef.current = setTimeout(() => {
            stopTyping(selectedRoomId);
        }, 800);
    };

    const handleSendMessage = () => {
        const content = messageText.trim();

        if (!content || !selectedRoomId) return;

        sendChatMessage({
            roomChatId: selectedRoomId,
            content,
            type: 'text',
        });

        setMessageText('');
        stopTyping(selectedRoomId);
    };
    const handleExplainMessage = async (message) => {
        if (!message?._id) return;

        try {
            setExplainingMessageId(message._id);
            setAiExplanation(null);

            const data = await explainMessageWithAI(message._id);

            setAiExplanation({
                messageId: message._id,
                originalContent: data.originalContent,
                explanation: data.explanation,
            });
        } catch (error) {
            console.log('handleExplainMessage error:', error);

            setAiExplanation({
                messageId: message._id,
                originalContent: message.content,
                explanation: error.response?.data?.message || 'Không thể giải thích tin nhắn này',
            });
        } finally {
            setExplainingMessageId(null);
        }
    };
    const handleGenerateRoomTheme = async () => {
        if (!selectedRoomId) return;

        const prompt = themePrompt.trim();

        if (!prompt) {
            setThemeMessage('Bạn hãy nhập mô tả theme trước.');
            return;
        }

        try {
            setGeneratingTheme(true);
            setThemeMessage('');

            const data = await generateRoomThemeWithAI({
                roomId: selectedRoomId,
                prompt,
            });

            const newThemeConfig = data.themeConfig;

            setSelectedRoom((prev) => {
                if (!prev) return prev;

                return {
                    ...prev,
                    themeConfig: newThemeConfig,
                };
            });

            setRooms((prev) =>
                prev.map((room) => {
                    const roomId = getRoomId(room);

                    if (roomId !== selectedRoomId) return room;

                    return {
                        ...room,
                        themeConfig: newThemeConfig,
                    };
                }),
            );

            if (data.coverImageGenerated) {
                setThemeMessage('AI đã tạo theme và ảnh cover thành công.');
            } else {
                setThemeMessage(data.coverImageError || 'AI đã tạo màu theme, nhưng chưa tạo được ảnh cover.');
            }
        } catch (error) {
            console.log('handleGenerateRoomTheme error:', error);
            setThemeMessage(error.response?.data?.message || 'Tạo theme thất bại.');
        } finally {
            setGeneratingTheme(false);
        }
    };
    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    const renderRoomAvatar = (display, size = 'h-12 w-12') => {
        if (display.avatar) {
            return <img src={display.avatar} alt={display.name} className={`${size} rounded-full object-cover`} />;
        }

        return (
            <div className={`${size} flex items-center justify-center rounded-full bg-primary/10 text-primary`}>
                {display.isGroup ? <UsersRound className="h-6 w-6" /> : <UserRound className="h-6 w-6" />}
            </div>
        );
    };

    const renderReplyPreview = (message) => {
        if (!message.reply_to) return null;

        const reply = message.reply_to;

        return (
            <div className="mb-1.5 rounded-2xl border-l-4 border-white/50 bg-black/10 px-3 py-2 text-xs opacity-90 dark:bg-white/10">
                <div className="font-semibold">{reply.user_id?.fullName || reply.user_id?.username || 'Tin nhắn'}</div>
                <div className="line-clamp-1">
                    {reply.revoked ? 'Tin nhắn đã được thu hồi' : reply.content || 'Hình ảnh'}
                </div>
            </div>
        );
    };

    const renderMessageContent = (message, isMe) => {
        if (message.revoked) {
            return <span className="italic opacity-70">Tin nhắn đã được thu hồi</span>;
        }

        if (message.type === 'system') {
            return <span>{message.content}</span>;
        }

        return (
            <>
                {renderReplyPreview(message)}

                {message.images?.length > 0 && (
                    <div className="mb-2 grid max-w-[260px] grid-cols-2 gap-1 overflow-hidden rounded-2xl">
                        {message.images.map((image, index) => (
                            <img
                                key={image.public_id || image.url || index}
                                src={image.url}
                                alt="message"
                                className="h-32 w-full object-cover"
                            />
                        ))}
                    </div>
                )}

                {message.content && <div className="whitespace-pre-wrap break-words">{message.content}</div>}

                {message.reactions?.length > 0 && (
                    <div
                        className={`mt-1 flex flex-wrap gap-1 text-xs ${
                            isMe ? 'justify-end text-white' : 'justify-start text-gray-700 dark:text-gray-200'
                        }`}
                    >
                        {message.reactions.slice(0, 4).map((reaction, index) => (
                            <span
                                key={`${reaction.user_id}-${reaction.emoji}-${index}`}
                                className="rounded-full bg-white/20 px-1.5 py-0.5"
                            >
                                {reaction.emoji}
                            </span>
                        ))}
                    </div>
                )}
            </>
        );
    };

    return (
        <div className="h-full overflow-hidden bg-[#f4f7fb] p-3 text-gray-900 dark:bg-[#0f1117] dark:text-white">
            <div className="grid h-full grid-cols-12 overflow-hidden rounded-[28px] border border-blue-100 bg-white shadow-sm dark:border-white/10 dark:bg-[#181b22]">
                <aside className="col-span-12 h-full border-r border-blue-100 bg-white dark:border-white/10 dark:bg-[#181b22] md:col-span-4 lg:col-span-3">
                    <div className="flex h-full flex-col">
                        <div className="border-b border-blue-100 p-5 dark:border-white/10">
                            <div className="flex items-center justify-between gap-3">
                                <div>
                                    <h1 className="text-2xl font-bold">Tin nhắn</h1>
                                    <p className="mt-1 text-xs text-gray-500">{rooms.length} đoạn chat</p>
                                </div>

                                <button
                                    type="button"
                                    className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-gray-600 transition hover:bg-blue-100 dark:bg-white/5 dark:text-gray-300 dark:hover:bg-white/10"
                                >
                                    <MoreHorizontal className="h-5 w-5" />
                                </button>
                            </div>

                            <div className="relative mt-4">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                <input
                                    type="text"
                                    value={searchKeyword}
                                    onChange={(e) => setSearchKeyword(e.target.value)}
                                    placeholder="Tìm kiếm đoạn chat..."
                                    className="h-11 w-full rounded-2xl border border-blue-100 bg-blue-50/70 pl-10 pr-4 text-sm outline-none transition focus:border-primary focus:bg-white dark:border-white/10 dark:bg-white/5 dark:focus:bg-white/10"
                                />
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-3">
                            {loadingRooms ? (
                                <div className="flex h-full flex-col items-center justify-center text-center text-sm text-gray-500">
                                    <MessageCircle className="mb-3 h-8 w-8 opacity-50" />
                                    Đang tải đoạn chat...
                                </div>
                            ) : filteredRooms.length === 0 ? (
                                <div className="flex h-full flex-col items-center justify-center text-center text-sm text-gray-500">
                                    <MessageCircle className="mb-3 h-8 w-8 opacity-50" />
                                    Chưa có đoạn chat nào.
                                </div>
                            ) : (
                                filteredRooms.map((room) => {
                                    const roomId = getRoomId(room);
                                    const display = getRoomDisplay(room);
                                    const active = selectedRoomId === roomId;
                                    const unreadCount = room.currentUserRoomState?.unreadCount || 0;
                                    const typingText = getTypingText(roomId);

                                    return (
                                        <button
                                            key={roomId}
                                            type="button"
                                            onClick={() => handleSelectRoom(room)}
                                            className={`mb-2 flex w-full items-center gap-3 rounded-3xl p-3 text-left transition ${
                                                active
                                                    ? 'bg-primary/10 ring-1 ring-primary/20 dark:bg-primary/20'
                                                    : 'hover:bg-blue-50/80 dark:hover:bg-white/5'
                                            }`}
                                        >
                                            <div className="relative h-12 w-12 shrink-0">
                                                {renderRoomAvatar(display)}

                                                {display.isOnline && (
                                                    <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-green-500 dark:border-[#181b22]" />
                                                )}
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <div className="flex items-center justify-between gap-2">
                                                    <div className="truncate text-sm font-semibold">{display.name}</div>

                                                    {unreadCount > 0 && !active && (
                                                        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-bold text-white">
                                                            {unreadCount > 99 ? '99+' : unreadCount}
                                                        </span>
                                                    )}
                                                </div>

                                                <div
                                                    className={`truncate text-xs ${
                                                        typingText
                                                            ? 'font-medium text-primary'
                                                            : unreadCount > 0 && !active
                                                              ? 'font-semibold text-gray-800 dark:text-gray-100'
                                                              : 'text-gray-500 dark:text-gray-400'
                                                    }`}
                                                >
                                                    {typingText || getLastMessageText(room, display)}
                                                </div>
                                            </div>
                                        </button>
                                    );
                                })
                            )}
                        </div>
                    </div>
                </aside>

                <main
                    className="hidden h-full flex-col bg-blue-50/40 dark:bg-[#0f1117] md:col-span-8 md:flex lg:col-span-9"
                    style={chatShellStyle}
                >
                    {!selectedRoom ? (
                        <div className="flex h-full flex-col items-center justify-center px-8 text-center">
                            <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-white text-primary shadow-sm dark:bg-white/10">
                                <MessageCircle className="h-10 w-10" />
                            </div>

                            <h2 className="text-2xl font-bold">Chọn một đoạn chat</h2>
                            <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">
                                Chọn bạn bè hoặc nhóm ở danh sách bên trái để bắt đầu trò chuyện realtime.
                            </p>
                        </div>
                    ) : (
                        <>
                            <div
                                className="flex h-20 items-center justify-between gap-3 border-b border-blue-100 bg-white px-5 dark:border-white/10 dark:bg-[#181b22]"
                                style={chatHeaderStyle}
                            >
                                <div className="flex min-w-0 items-center gap-3">
                                    <div className="relative h-12 w-12 shrink-0">
                                        {renderRoomAvatar(selectedRoomDisplay || {}, 'h-12 w-12')}

                                        {selectedRoomDisplay?.isOnline && (
                                            <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-green-500 dark:border-[#181b22]" />
                                        )}
                                    </div>

                                    <div className="min-w-0">
                                        <h2 className={`truncate font-bold ${hasAITheme ? 'text-white' : ''}`}>
                                            {selectedRoomDisplay?.name || 'Đoạn chat'}
                                        </h2>
                                        <p
                                            className={`truncate text-xs ${hasAITheme ? 'text-white/70' : 'text-gray-500'}`}
                                        >
                                            {getTypingText(selectedRoomId) ||
                                                selectedRoomDisplay?.sub ||
                                                'Đang trò chuyện'}
                                        </p>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setOpenThemeBox((prev) => !prev)}
                                    className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-gray-600 transition hover:bg-blue-100 dark:bg-white/5 dark:text-gray-300 dark:hover:bg-white/10"
                                    title="Tạo theme bằng AI"
                                >
                                    <MoreHorizontal className="h-5 w-5" />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto px-5 py-5" style={chatBodyStyle}>
                                {loadingMessages ? (
                                    <div className="flex h-full items-center justify-center text-sm text-gray-500">
                                        Đang tải tin nhắn...
                                    </div>
                                ) : messages.length === 0 ? (
                                    <div className="flex h-full flex-col items-center justify-center text-center text-sm text-gray-500">
                                        <MessageCircle className="mb-3 h-9 w-9 opacity-50" />
                                        Chưa có tin nhắn nào. Hãy bắt đầu cuộc trò chuyện.
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        {messages.map((message) => {
                                            const senderId = getSenderId(message);
                                            const isMe = senderId === currentUser?._id;
                                            const sender =
                                                message.user_id && typeof message.user_id === 'object'
                                                    ? message.user_id
                                                    : selectedRoom.members?.find(
                                                          (member) => member?.user?._id === senderId,
                                                      )?.user;

                                            if (message.type === 'system') {
                                                return (
                                                    <div key={message._id} className="flex justify-center">
                                                        <div className="rounded-full bg-white px-4 py-1.5 text-xs text-gray-500 shadow-sm dark:bg-white/10 dark:text-gray-300">
                                                            {message.content}
                                                        </div>
                                                    </div>
                                                );
                                            }

                                            return (
                                                <div
                                                    key={message._id}
                                                    className={`group flex items-end gap-2 ${
                                                        isMe ? 'justify-end' : 'justify-start'
                                                    }`}
                                                >
                                                    {!isMe && (
                                                        <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full bg-primary/10">
                                                            {sender?.avatar ? (
                                                                <img
                                                                    src={sender.avatar}
                                                                    alt={sender.fullName}
                                                                    className="h-full w-full object-cover"
                                                                />
                                                            ) : (
                                                                <div className="flex h-full w-full items-center justify-center text-primary">
                                                                    <UserRound className="h-4 w-4" />
                                                                </div>
                                                            )}
                                                        </div>
                                                    )}

                                                    <div
                                                        className={`flex max-w-[72%] flex-col ${
                                                            isMe ? 'items-end' : 'items-start'
                                                        }`}
                                                    >
                                                        {!isMe && selectedRoom.typeRoom === 'group' && (
                                                            <div className="mb-1 px-1 text-xs font-medium text-gray-500">
                                                                {sender?.fullName || 'Người dùng'}
                                                            </div>
                                                        )}

                                                        <div
                                                            className={`rounded-3xl px-4 py-2.5 text-sm leading-relaxed shadow-sm ${
                                                                isMe
                                                                    ? 'rounded-br-md bg-primary text-white'
                                                                    : 'rounded-bl-md border border-blue-100 bg-white text-gray-900 dark:border-white/10 dark:bg-[#181b22] dark:text-white'
                                                            }`}
                                                            style={isMe ? myMessageStyle : otherMessageStyle}
                                                        >
                                                            {renderMessageContent(message, isMe)}
                                                        </div>
                                                        {message.content &&
                                                            !message.revoked &&
                                                            message.type !== 'system' && (
                                                                <button
                                                                    type="button"
                                                                    onClick={() => handleExplainMessage(message)}
                                                                    disabled={explainingMessageId === message._id}
                                                                    className="mt-1 px-1 text-[11px] font-medium text-primary opacity-0 transition group-hover:opacity-100 disabled:opacity-50"
                                                                >
                                                                    {explainingMessageId === message._id
                                                                        ? 'AI đang giải thích...'
                                                                        : 'AI giải thích'}
                                                                </button>
                                                            )}
                                                        {aiExplanation?.messageId === message._id && (
                                                            <div className="mt-2 max-w-[320px] rounded-2xl border border-blue-100 bg-white px-3 py-2 text-xs text-gray-700 shadow-sm dark:border-white/10 dark:bg-[#181b22] dark:text-gray-200">
                                                                <div className="mb-1 font-semibold text-primary">
                                                                    AI giải thích
                                                                </div>
                                                                <div className="whitespace-pre-wrap leading-5">
                                                                    {aiExplanation.explanation}
                                                                </div>
                                                            </div>
                                                        )}
                                                        <div className="mt-1 px-1 text-[11px] text-gray-400 opacity-0 transition group-hover:opacity-100">
                                                            {formatTime(message.createdAt)}
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}

                                        <div ref={bottomRef} />
                                    </div>
                                )}
                            </div>

                            <div
                                className="border-t border-blue-100 bg-white p-4 dark:border-white/10 dark:bg-[#181b22]"
                                style={chatFooterStyle}
                            >
                                <div
                                    className="flex items-end gap-2 rounded-3xl border border-blue-100 bg-blue-50/70 p-2 shadow-sm dark:border-white/10 dark:bg-white/5"
                                    style={chatInputBoxStyle}
                                >
                                    <button
                                        type="button"
                                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-gray-500 transition hover:bg-white hover:text-primary dark:hover:bg-white/10"
                                    >
                                        <ImageIcon className="h-5 w-5" />
                                    </button>

                                    <textarea
                                        value={messageText}
                                        onChange={handleChangeMessage}
                                        onKeyDown={handleKeyDown}
                                        rows={1}
                                        placeholder="Nhập tin nhắn..."
                                        className={`max-h-32 min-h-[44px] flex-1 resize-none bg-transparent px-2 py-3 text-sm outline-none ${
                                            hasAITheme ? 'text-white placeholder:text-white/45' : ''
                                        }`}
                                    />

                                    <button
                                        type="button"
                                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-gray-500 transition hover:bg-white hover:text-primary dark:hover:bg-white/10"
                                    >
                                        <Smile className="h-5 w-5" />
                                    </button>

                                    <button
                                        type="button"
                                        onClick={handleSendMessage}
                                        disabled={!messageText.trim()}
                                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        <Send className="h-5 w-5" />
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </main>
            </div>
        </div>
    );
}

export default Messenger;
