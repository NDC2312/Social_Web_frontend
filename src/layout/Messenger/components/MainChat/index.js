import { Tooltip, Avatar } from '@mui/material';
import moment from 'moment';

// icon
import { AiOutlineCloseCircle } from 'react-icons/ai';
import { TiTick } from 'react-icons/ti';
import { AiOutlineHeart } from 'react-icons/ai';
import { BsFillReplyFill } from 'react-icons/bs';

import useDebounce from '../../../../hooks/useDebounce';
import ItemsList from '../../../../components/ItemsList';
import { useRef, useEffect } from 'react';

function MainChat({ state, user, messagesEndRef, dispatch, setOneState, searchPeopleToNewMessage }) {
    // console.log('mainchat', state);
    const prevLenRef = useRef(0);
    const roomId = state.currentRoom;

    // console.log('roomId', roomId);
    // 1) đổi phòng -> kéo xuống cuối 1 lần
    useEffect(() => {
        const t = setTimeout(() => {
            messagesEndRef?.current?.scrollIntoView({ behavior: 'auto' });
        }, 0);
        return () => clearTimeout(t);
    }, [roomId]);

    // 2) tin nhắn mới -> chỉ smooth khi mình gửi
    useEffect(() => {
        const len = state.allMessenger?.length || 0;
        const prevLen = prevLenRef.current;

        if (len > prevLen) {
            const lastMsg = state.allMessenger[len - 1];
            const isMe = lastMsg?.user_id === user?._id;

            if (isMe) {
                messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
            }
        }

        prevLenRef.current = len;
    }, [state.allMessenger?.length, user?._id]);

    const getGroupHeaderName = () => {
        const members = state.currentRoomData?.members || [];

        if (!members.length) return '';

        const displayMembers = members.slice(0, 3);

        const names = displayMembers.map((m) => {
            const fullName = m?.user?.fullName || '';
            const parts = fullName.trim().split(' ');
            return parts[parts.length - 1]; // lấy tên cuối
        });

        const remain = members.length - displayMembers.length;

        return remain > 0 ? `${names.join(', ')} +${remain}` : names.join(', ');
    };

    const messBox = () => {
        if (!state.allMessenger?.length || !user) return null;

        // Map member theo user_id để lookup nhanh (group)
        const memberMap = new Map((state.currentRoomData?.members || []).map((m) => [m?.user_id, m?.user]));

        return state.allMessenger.map((c) => {
            const isMe = c?.user_id === user?._id;

            // Lấy info người gửi:
            // - FRIEND: người còn lại = state.receiveUser
            // - GROUP: lookup trong memberMap theo c.user_id
            const sender = state.isGroup ? (isMe ? user : memberMap.get(c?.user_id)) : isMe ? user : state.receiveUser;

            const senderName =
                sender?.fullName ||
                sender?.user?.fullName || // phòng khi data lồng thêm user
                'Thành viên';

            const senderAvatar =
                sender?.avatar ||
                sender?.user?.avatar || // phòng khi data lồng thêm user
                '';

            return (
                <div
                    key={c?._id}
                    className={`chat-message max-w-[80%] md:max-w-[50%] chat-message-${
                        isMe ? 'right' : 'left mb-2'
                    } flex items-center`}
                >
                    {/* Avatar + name (chỉ hiện với tin nhắn của người khác) */}
                    {!isMe && (
                        <div className="flex items-center image relative">
                            <Avatar
                                src={senderAvatar}
                                className="mr-1 border-[1px] border-[#8EABB4] rounded-full w-8 h-8 cursor-pointer"
                                alt="AVATAR"
                            />

                            {/* Group thì show tên người gửi trên bubble */}
                            {state.isGroup && (
                                <p className="text-[#333]/70 w-auto whitespace-nowrap dark:text-white/50 text-[13px] absolute top-[-12px] left-12">
                                    {senderName}
                                </p>
                            )}
                        </div>
                    )}

                    <div className="flex items-center group relative">
                        <Tooltip title={moment(c?.createdAt).fromNow()} placement="top">
                            {(c?.content || (c?.images?.length ?? 0) > 0) && (
                                <div
                                    className={`order-1 chat-element md:max-w-[70%] break-words rounded-2xl md:rounded-[25px] ${
                                        isMe
                                            ? 'dark:bg-[#006064] bg-[#8eabb4]'
                                            : 'dark:bg-[#3E4042] bg-white box-shadow text-black'
                                    } px-3 py-2 ml-1 dark:text-white`}
                                >
                                    {c?.content && c.content}

                                    {c?.images?.length > 0 &&
                                        c.images.map((img, i) => (
                                            <div key={i}>
                                                {img?.url && (
                                                    <img
                                                        src={img.url}
                                                        alt="attachment"
                                                        className="max-h-[300px] w-auto object-contain rounded-md"
                                                        onLoad={() =>
                                                            messagesEndRef?.current?.scrollIntoView({
                                                                behavior: 'auto',
                                                            })
                                                        }
                                                    />
                                                )}
                                            </div>
                                        ))}
                                </div>
                            )}
                        </Tooltip>

                        <div
                            className={`flex items-center absolute gap-x-1 text-xl h-full opacity-50 text-black dark:text-white ${
                                isMe ? 'left-[-45px] flex-row-reverse' : 'right-[-45px]'
                            }`}
                        >
                            <AiOutlineHeart className="hidden cursor-pointer shrink-0 group-hover:flex" />
                            <BsFillReplyFill className="hidden cursor-pointer shrink-0 group-hover:flex" />
                        </div>
                    </div>
                </div>
            );
        });
    };

    if (state.isNewMessage) {
        return (
            <>
                <div className="px-4 py-2 border-bottom d-none d-lg-block">
                    <div className="flex flex-wrap items-center py-1 create-new-message gap-x-1 ">
                        <div className="flex gap-x-0.5 flex-wrap ">
                            <div className="to ">To:</div>
                            {state.listResultByPeopleSearch.length > 0 &&
                                state.listResultByPeopleSearch.map((l, k) => (
                                    <span
                                        key={k}
                                        role="button"
                                        className="flex items-center py-0.5 px-3 gap-x-0.5 text-white rounded-full bg-[#8EABB4] dark:bg-[#3A3B3C] mt-1 md:mt-0 "
                                    >
                                        {l ? l.user.fullName : 'nothing'}
                                        {/* {l.role === "Admin" && (
                      <TiTick className="text-[13px] text-white rounded-full bg-sky-500 " />
                    )} */}
                                        <AiOutlineCloseCircle
                                            className="remove-result-people "
                                            onClick={() => {
                                                const newListResult = state.listResultByPeopleSearch.filter(
                                                    (n) => n.user._id !== l.user._id,
                                                );
                                                setOneState('listResultByPeopleSearch', newListResult);
                                            }}
                                        />
                                    </span>
                                ))}
                        </div>
                        <div className="mt-1 ip md:mt-0 ">
                            <input
                                type="text"
                                value={state.textSearchNewMessage}
                                onChange={(e) => {
                                    setOneState('textSearchNewMessage', e.target.value);
                                    searchPeopleToNewMessage(e.target.value);
                                }}
                                className="rounded-full border-[#8EABB4] dark:border-0 focus:ring-0 dark:focus:border-0 pl-3 dark:bg-[#3A3B3C] dark:text-[#e4e6eb] dark:placeholder:text-[#e4e6eb] py-1 md:py-1.5 w-[150px] md:w-auto text-[14px] md:text-base mt-0 "
                                placeholder="Search user..."
                                style={{}}
                            />
                            <div className="mt-2 list-people-search-new-message">
                                {state.listPeopleToNewMessage.length > 0 && (
                                    <ItemsList
                                        dataSource={state.listPeopleToNewMessage}
                                        dispatch={dispatch}
                                        state={state}
                                        user={user}
                                    />
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="relative">
                    <div className="p-4 chat-messages"></div>
                </div>
            </>
        );
    }

    // if (!state.allMessenger.length) {
    //   return (
    //     <div className="text-center" style={{ marginTop: "50%" }}>
    //       U don&rsquo;t have any message. Let&rsquo;s send message to someone!
    //     </div>
    //   );
    // }
    return (
        <>
            <div className="px-4 py-2 border-bottom d-none d-lg-block">
                <div className="flex items-center py-1">
                    {/* Header: tên bạn bè */}
                    {/* {console.log('state.receiveUser', state)} */}

                    <div className="relative">
                        {state.isGroup ? (
                            ''
                        ) : (
                            <div className="h-10">
                                {state.receiveUser && state.receiveUser.avatar && (
                                    <Avatar
                                        src={state.receiveUser && state.receiveUser.avatar}
                                        className="w-10 h-10 mr-1 border rounded-full cursor-pointer dark:border-white "
                                        alt="avatar"
                                        // onClick={() => navigateToProfile(state.receiveUser._id)}
                                    />
                                )}
                            </div>
                        )}
                    </div>
                    {/* list name */}
                    <div className="w-full pl-3 grow text-ellipsis">
                        {state.isGroup ? (
                            <strong className="text-[12px] md:text-base truncate">{getGroupHeaderName()}</strong>
                        ) : (
                            <strong>{state.receiveUser ? state.receiveUser.fullName : ''}</strong>
                        )}
                    </div>
                </div>
            </div>
            <div className="relative">
                <div
                    className="chat-messages p-2 md:p-4 flex dark:bg-[#242526] overflow-y-auto"
                    style={{ margin: '0 7px' }}
                >
                    {messBox()}
                    <div ref={messagesEndRef} />
                </div>
            </div>
        </>
    );
}

export default MainChat;
