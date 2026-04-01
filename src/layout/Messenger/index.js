import { useState, useEffect, useReducer, useRef } from 'react';
import Header from '../components/Header';
import { AiOutlineCamera, AiOutlineSend } from 'react-icons/ai';
import ReactLoading from 'react-loading';
import useSound from 'use-sound';
import axios from 'axios';

import BoxChat from './components/BoxChat';
import MainChat from './components/MainChat';

import { useSelector } from 'react-redux';
import './messenger.css';
import { sendMessage, serverReturnMessage } from '../../sockets/chat.socket';
import socket from '../../config/socket';
import { toast } from 'react-toastify';
import { MdCancel } from 'react-icons/md';

import * as MessengerService from '../../services/messenger.services';
import * as UserService from '../../services/users';

const toTime = (v) => {
    if (!v) return 0;
    const t = new Date(v).getTime();
    return Number.isFinite(t) ? t : 0;
};

const sortRoomsByLastMessage = (rooms) => {
    return [...rooms].sort((a, b) => {
        const lastA = a?.messages?.[a.messages.length - 1];
        const lastB = b?.messages?.[b.messages.length - 1];

        const timeA = toTime(lastA?.createdAt);
        const timeB = toTime(lastB?.createdAt);

        return timeB - timeA;
    });
};

const initState = {
    roomList: [],
    sourceRoomList: [],
    currentRoom: null,
    receiveUser: null,
    allMessenger: [],
    listPeopleToNewMessage: [],
    listResultByPeopleSearch: [],
    textSearchNewMessage: '', // Text for search input to add people
    text: '',
    loading: false,
    isNewMessage: false,
    isGroup: false,
};

const GET_DATA_SUCCESS = 'GET_DATA_SUCCESS';
const SELECT_ROOM = 'SELECT_ROOM';
const SET_ONE_STATE = 'SET_ONE_STATE';
const HANDLE_SEND_MESS = 'HANDLE_SEND_MESS';
const ADD_MESSAGE = 'ADD_MESSAGE';
const CHANGE_ALL_MESSAGES = 'CHANGE_ALL_MESSAGES';
const IS_NEW_MESSAGE = 'IS_NEW_MESSAGE';
const SET_LOADING = 'SET_LOADING';
const SEARCH_USER_TO_NEW_MESSAGE = 'SEARCH_USER_TO_NEW_MESSAGE';
const ADD_USER_TO_SEND_NEW_MESSAGE = 'ADD_USER_TO_SEND_NEW_MESSAGE';
const CLEAR_WHEN_DUPLICATE = 'CLEAR_WHEN_DUPLICATE';

const reducer = (state, action) => {
    switch (action.type) {
        case GET_DATA_SUCCESS: {
            const roomList = action.payload.roomList;
            const firstRoom = roomList[0] || null;
            return {
                ...state,
                roomList,
                currentRoom: firstRoom ? firstRoom.roomId : null,
                allMessenger: firstRoom ? firstRoom.messages : [],
                sourceRoomList: roomList,
                receiveUser: firstRoom && firstRoom.typeRoom === 'friend' ? firstRoom.members : null,
                isGroup: firstRoom.typeRoom === 'group' ? true : false,
            };
        }
        case SELECT_ROOM: {
            return {
                ...state,
                currentRoom: action.payload.currentRoom,
                allMessenger: action.payload.messages,
                receiveUser: action.payload.receiveUser,
                isGroup: action.payload.isGroup,
                isNewMessage: false,
                currentRoomData: action.payload.room,
            };
        }
        case IS_NEW_MESSAGE: {
            return {
                ...state,
                roomList: [],
                allMessenger: [],
                isNewMessage: true,
                currentRoom: null,
                receiveUser: null,
                isGroup: false,
            };
        }
        case SEARCH_USER_TO_NEW_MESSAGE: {
            return {
                ...state,
                listPeopleToNewMessage: action.payload.listPeopleToNewMessage,
            };
        }
        case SET_ONE_STATE: {
            return {
                ...state,
                [action.payload.name]: action.payload.value,
            };
        }
        case SET_LOADING: {
            return {
                ...state,
                loading: action.payload.data,
            };
        }
        case ADD_MESSAGE: {
            return {
                ...state,
                allMessenger: [...state.allMessenger, action.payload],
            };
        }
        case HANDLE_SEND_MESS: {
            console.log('current', action.payload);
            const updatedRooms = state.roomList.map((room) =>
                room.roomId === state.currentRoom ? { ...room, messages: [...room.messages, action.payload] } : room,
            );
            return {
                ...state,
                allMessenger: [...state.allMessenger, action.payload],
                text: '',
                roomList: sortRoomsByLastMessage(updatedRooms),
            };
        }
        case CHANGE_ALL_MESSAGES: {
            const incoming = action.payload;
            const roomId = incoming?.roomChatId;

            if (!roomId) return state;

            // 1) update roomList: append đúng room theo roomChatId
            let found = false;
            const updatedRooms = state.roomList.map((room) => {
                if (room.roomId === roomId) {
                    found = true;
                    return { ...room, messages: [...(room.messages || []), incoming] };
                }
                return room;
            });

            // 2) nếu room chưa có trong list (chat mới), add mới vào đầu list
            const nextRooms = found
                ? updatedRooms
                : [
                      {
                          roomId,
                          typeRoom: incoming?.typeRoom || 'friend', // tuỳ backend bạn trả gì
                          members: incoming?.room?.members || [], // nếu có
                          title: incoming?.room?.title || '',
                          messages: [incoming],
                      },
                      ...updatedRooms,
                  ];

            // 3) chỉ update allMessenger nếu A đang đứng đúng phòng đó
            const shouldAppendToCurrent = state.currentRoom === roomId;

            return {
                ...state,
                roomList: sortRoomsByLastMessage(nextRooms),
                allMessenger: shouldAppendToCurrent ? [...(state.allMessenger || []), incoming] : state.allMessenger,
            };
        }

        case ADD_USER_TO_SEND_NEW_MESSAGE: {
            return {
                ...state,
                textSearchNewMessage: '',
                listPeopleToNewMessage: [],
                listResultByPeopleSearch: action.payload.listResultByPeopleSearch,
            };
        }

        case CLEAR_WHEN_DUPLICATE: {
            return {
                ...state,
                listPeopleToNewMessage: [],
                textSearchNewMessage: '',
            };
        }

        default: {
            throw new Error('Invalid action');
        }
    }
};

const initImage = {
    url: '',
    public_id: '',
};

function MessengerLayout() {
    const { theme } = useSelector((state) => state.theme);
    const user = useSelector((state) => state.user?.infoUser || {});

    const [state, dispatch] = useReducer(reducer, initState);
    const [images, setImages] = useState(initImage);
    const [formData, setFormData] = useState(null);

    const messagesEndRef = useRef(null);
    const emailInputRef = useRef(null);
    const path = '/sounds/message_sound.mp3';

    const [playSound] = useSound(path, { volume: 0.2 });

    useEffect(() => {
        const fetch = async () => {
            const res = await MessengerService.getListFriendChat();
            const ok = sortRoomsByLastMessage(res);
            // console.log("res", res);
            // console.log("ok", ok);
            dispatch({
                type: GET_DATA_SUCCESS,
                payload: {
                    roomList: ok,
                },
            });
        };
        fetch();
    }, []);
    // console.log("state isNewMessage", state.isNewMessage);
    useEffect(() => {
        return () => {
            if (images?.url) URL.revokeObjectURL(images.url);
        };
    }, [images]);

    useEffect(() => {
        socket.on('connect_error', (err) => {
            console.log('SOCKET AUTH FAIL:', err.message);
        });

        if (state.currentRoom) {
            socket.emit('CLIENT_JOIN_ROOM', state.currentRoom);
        }

        const handleServerReturnMessage = (data) => {
            // chỉ play/scroll nếu tin nhắn thuộc phòng đang mở
            if (data?.roomChatId === state.currentRoom) {
                playSound();
                emailInputRef.current?.focus();
                messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
            }
            console.log('datadata', data);
            dispatch({ type: CHANGE_ALL_MESSAGES, payload: data });
            playSound();
            emailInputRef.current?.focus();
            messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        };

        socket.on('SERVER_RETURN_MESSAGE', handleServerReturnMessage);

        return () => {
            socket.off('SERVER_RETURN_MESSAGE', handleServerReturnMessage);
        };
    }, [state.currentRoom]);

    const setOneState = (name, value) => {
        dispatch({
            type: SET_ONE_STATE,
            payload: {
                name,
                value,
            },
        });
    };

    const setLoading = (value) => {
        // console.log("value", value);
        dispatch({
            type: SET_LOADING,
            payload: {
                data: value,
            },
        });
    };

    const handleUpImageToCloud = async () => {
        const data = await axios.post('https://api.cloudinary.com/v1_1/dn2u3dcrh/upload', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        console.log('Upload thành công:', data);
        return data.data;
    };

    const getLastName = (fullName) => {
        if (!fullName) return '';
        const parts = fullName.trim().split(' ');
        return parts[parts.length - 1];
    };
    const makeGroupTitle = (listResult) => {
        if (!listResult || listResult.length === 0) return 'Nhóm mới';

        const names = listResult.map((u) => getLastName(u.user.fullName));

        if (names.length === 1) {
            return names[0];
        } else if (names.length === 2) {
            return `${names[0]}, ${names[1]}`;
        } else {
            return `${names[0]}, ${names[1]} +${names.length - 2}`;
        }
    };

    const handleSendMess = async () => {
        setLoading(true);
        try {
            const { text, currentRoom } = state;
            let roomChatId = currentRoom;

            if (!text && !images.url) {
                setLoading(false);
                return;
            }

            // upload ảnh nếu có
            let imageUrl = images;
            if (imageUrl?.url) {
                imageUrl = await handleUpImageToCloud();
                if (!imageUrl?.url) {
                    setLoading(false);
                    setImages(initImage);
                    return;
                }
            }

            // ====== CASE: Tin nhắn mới ======
            if (!roomChatId && state.isNewMessage) {
                // 1 người: friend
                if (state.listResultByPeopleSearch.length === 1) {
                    const picked = state.listResultByPeopleSearch[0];
                    const toUserId = picked?.user?._id;

                    if (!toUserId) {
                        toast.warning('Thiếu userId người nhận');
                        setLoading(false);
                        return;
                    }

                    // nếu search có roomChatId thì dùng luôn
                    roomChatId = picked?.roomChatId || null;
                    // console.log('toUserId', toUserId);
                    // không có roomChatId -> gọi BE get-or-create
                    if (!roomChatId) {
                        const rs = await MessengerService.getOrCreateRoomChatFriend(toUserId);
                        roomChatId = rs?._id;
                    }

                    if (!roomChatId) {
                        toast.warning('Không lấy được roomChatId (friend)');
                        setLoading(false);
                        return;
                    }

                    // set state để UI biết đã có room
                    setOneState('currentRoom', roomChatId);
                    setOneState('isGroup', false);
                }
                // 2+ người: group (giữ nguyên logic cũ)
                else {
                    const usersId = state.listResultByPeopleSearch.map((u) => u.user._id);
                    const title = makeGroupTitle(state.listResultByPeopleSearch);

                    const newRoom = await MessengerService.createRoomChatGroup({
                        title: title || '',
                        usersId,
                    });

                    roomChatId = newRoom?._id;

                    if (!roomChatId) {
                        toast.warning('Không tạo được group room');
                        setLoading(false);
                        return;
                    }

                    dispatch({
                        type: SELECT_ROOM,
                        payload: {
                            currentRoom: roomChatId,
                            messages: [],
                            isGroup: true,
                            receiveUser: null,
                            room: {
                                roomId: roomChatId,
                                members: newRoom.members || [],
                                typeRoom: 'group',
                                messages: [],
                                title: newRoom.title,
                            },
                        },
                    });
                }
            }

            if (!roomChatId) {
                toast.warning('Thiếu roomChatId để gửi');
                setLoading(false);
                return;
            }

            // tạo message để gửi socket
            const newMessage = {
                _id: Date.now().toString(),
                user_id: user._id,
                user: {
                    _id: user._id,
                    avatar: user.avatar,
                    fullName: user.fullName,
                },
                roomChatId,
                createdAt: Date.now(),
            };

            if (text) newMessage.content = text;
            if (imageUrl?.url) newMessage.images = [imageUrl];
            console.log('FINAL roomChatId:', roomChatId);
            console.log('isNewMessage:', state.isNewMessage);
            console.log('isGroup:', state.isGroup);

            setImages(initImage);
            console.log('🟣 newMessage to send:', newMessage);
            dispatch({
                type: HANDLE_SEND_MESS,
                payload: newMessage,
            });

            sendMessage(newMessage);
        } catch (error) {
            console.log(error);
            toast.error('Gửi tin nhắn lỗi');
        }
        setLoading(false);
    };

    const handleImage = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        console.log('file', file);
        const maxSize = 2 * 1024 * 1024;
        if (file.size > maxSize) {
            toast.warning('Ảnh không vượt quá 2MB!');
            e.target.value = null;
            return;
        }

        setImages({ url: URL.createObjectURL(file) });

        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', 'p2qqbz5d');

        formData.append('folder', `social-fb/messenger/roomId_${state.currentRoom}`);
        setFormData(formData);
        e.target.value = null;
    };

    const searchPeopleToNewMessage = async (text) => {
        if (!text) {
            return;
        }
        try {
            console.log(text);
            const data = await UserService.searchPeopleToNewMessage(text);
            console.log(data);
            dispatch({
                type: SEARCH_USER_TO_NEW_MESSAGE,
                payload: {
                    listPeopleToNewMessage: data.friends,
                },
            });
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="w-screen h-screen overflow-hidden">
            <Header user={user} />
            <div className="pt-[38px] md:pt-[59px] overflow-x-hidden">
                <div className="w-screen grid grid-cols-4 px-5 py-2 md:py-[10px] relative">
                    <div className="col-span-1">
                        <BoxChat
                            dispatch={dispatch}
                            state={state}
                            user={user}
                            theme={theme}
                            setOneState={setOneState}
                        />
                    </div>
                    <div className="col-span-3">
                        <MainChat
                            dispatch={dispatch}
                            state={state}
                            user={user}
                            setOneState={setOneState}
                            messagesEndRef={messagesEndRef}
                            searchPeopleToNewMessage={searchPeopleToNewMessage}
                        />
                        <form
                            onSubmit={async (e) => {
                                e.preventDefault();
                                if (state.isNewMessage) {
                                    if (state.listResultByPeopleSearch.length > 1) {
                                        setOneState('isGroup', true);
                                    }
                                    handleSendMess();
                                } else {
                                    if ((!state.text && !images.url) || !state.currentRoom) return;
                                    handleSendMess();
                                }
                            }}
                            className="flex-grow-0 py-3 px-4"
                        >
                            <div className="w-full h-full rounded-full flex gap-x-2 items-center relative ">
                                {images?.url && (
                                    <div className="absolute w-[200px] h-[100px] md:w-[400px] md:h-[200px] rounded-md dark:bg-[#18191A] border dark:border-white/50 top-[-120px] md:top-[-220px] right-[60px] z-[20] flex items-center justify-center bg-[#8EABB4] border-[#333]/70 ">
                                        {state.loading && (
                                            <div className="absolute z-[21] bg-black/50 w-full h-full flex items-center justify-center ">
                                                <ReactLoading type="spin" width={40} height={40} color="#7d838c" />
                                            </div>
                                        )}
                                        <img
                                            src={images?.url}
                                            alt="attachment"
                                            className="h-full w-auto object-contain "
                                        />
                                        {!state.loading && (
                                            <MdCancel
                                                className="absolute text-2xl cursor-pointer top-1 right-1 transition-50 group-hover:flex opacity-50 hover:opacity-100 text-white  "
                                                onClick={() => {
                                                    setImages(initImage);
                                                }}
                                            />
                                        )}
                                    </div>
                                )}
                                <input
                                    type="text"
                                    className="w-full bg-inherit placeholder:font-normal outline-none focus:ring-0 focus:ring-blue-300 focus:border-blue-300 rounded-full border-[1px] border-[#8EABB4] flex px-4 py-2 items-center "
                                    placeholder="Nhập tin nhắn..."
                                    value={state.text}
                                    onChange={(e) => setOneState('text', e.target.value)}
                                    ref={emailInputRef}
                                />
                                <label>
                                    <AiOutlineCamera className="shrink-0 text-xl transition-50 opacity-60 hover:opacity-100 dark:text-[#b0b3b8] cursor-pointer " />
                                    <input onChange={handleImage} type="file" accept="image/*" name="avatar" hidden />
                                </label>
                                <button
                                    className="shrink-0 text-xl opacity-50 hover:opacity-80 cursor-pointer  "
                                    type="submit"
                                    disabled={state.loading || (!state.text && !images.url)}
                                >
                                    {state.loading ? (
                                        <ReactLoading type="spin" width={20} height={20} color="#7d838c" />
                                    ) : (
                                        <AiOutlineSend />
                                    )}
                                </button>
                            </div>
                        </form>
                        {/* form add new message */}
                        {!state.allMessenger.length && !state.isNewMessage ? <></> : <></>}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MessengerLayout;
