import { Avatar, Tooltip } from '@mui/material';
import { AiOutlinePlusSquare, AiOutlineCloseSquare, AiOutlineCloseCircle } from 'react-icons/ai';
import GroupAvatar from './GroupAvatar';

const IS_NEW_MESSAGE = 'IS_NEW_MESSAGE';

function BoxChat({ dispatch, setOneState, state, user }) {
    // console.log("dispatch", dispatch);
    // console.log("state", state);
    const getGroupTitle = (room, currentUserId) => {
        const members = room?.members || [];

        // bỏ chính mình ra để hiển thị "những người còn lại" cho giống Messenger
        const others = members.filter((mem) => mem?.user?._id !== currentUserId);

        if (!others.length) return room?.title || 'Group chat';

        const pick = others.slice(0, 3);

        const names = pick.map((mem) => {
            const fullName = mem?.user?.fullName || '';
            const parts = fullName.trim().split(' ');
            return parts[parts.length - 1] || 'TV'; // lấy tên cuối
        });

        const remain = others.length - pick.length;

        return remain > 0 ? `${names.join(', ')} +${remain}` : names.join(', ');
    };

    const boxUser = (m) => {
        const last = m?.messages?.[m.messages.length - 1];
        // console.log('m', m);
        // GROUP
        if (m?.typeRoom === 'group') {
            return (
                <div className="flex items-center w-full">
                    <GroupAvatar members={m.members} currentUserId={user?._id} />

                    <div className="hidden md:flex flex-col pl-3 w-full">
                        <strong className="flex-grow">{m?.title || 'Group chat'}</strong>
                        <div className="last-mess">
                            {`${last?.user_id === user?._id ? 'Bạn: ' : ''}${
                                last?.content
                                    ? last.content
                                    : last?.images
                                    ? `Đã gửi ${last.images.length} hình ảnh`
                                    : ''
                            }`}
                        </div>
                    </div>
                </div>
            );
        }

        // FRIEND
        const otherMember = m?.members?.find((mem) => (mem?.user?._id || mem?._id) !== user?._id);
        const otherUser = otherMember?.user || otherMember;

        return (
            <div className="flex items-center w-full">
                <Avatar
                    src={otherUser?.avatar}
                    className="w-10 h-10 bg-white border-[1px] border-[#8eabb4]"
                    alt="avatar"
                />
                <div className="pl-3 w-full hidden md:flex flex-col">
                    <strong className="flex-grow">{otherUser?.fullName || 'Người dùng'}</strong>
                    <div className="font-normal last-mess text-ellipsis w-full">
                        {`${last?.user_id === user?._id ? 'Bạn: ' : ''}${
                            last?.content ? last.content : last?.images ? `Đã gửi ${last.images.length} hình ảnh` : ''
                        }`}
                    </div>
                </div>
            </div>
        );
    };

    const colLeft = () => {
        if (!state.roomList) return 'Nothing...';
        return state.roomList.map((m, id) => {
            // console.log("m", m);
            return (
                <div
                    key={id}
                    className={` col-left ${
                        m.roomId === state.currentRoom ? 'active' : ''
                    } md:p-2.5  md:h-auto rounded-lg `}
                >
                    <div
                        role="button"
                        className="flex"
                        onClick={() => {
                            const otherMember = m.members.find((mem) => (mem?.user?._id || mem?._id) !== user?._id);
                            const otherUser = otherMember?.user || otherMember;
                            dispatch({
                                type: 'SELECT_ROOM',
                                payload: {
                                    currentRoom: m.roomId,
                                    messages: m.messages,
                                    isGroup: m.typeRoom === 'group',
                                    receiveUser: m.typeRoom === 'friend' ? otherUser : null,
                                    room: m,
                                },
                            });
                        }}
                    >
                        {m && <div className="w-full h-full items-start flex">{boxUser(m)}</div>}
                    </div>
                </div>
            );
        });
    };

    return (
        <div className="overflow-x-hidden">
            <div className="overflow-x-hidden">
                <div className="flex justify-between items-center pt-4">
                    <h2 className="text-[#658189] font-weight text-xl sm:text-2xl md:text-3xl  ">Đoạn chat</h2>
                    {/* btn add new message */}
                    {state.isNewMessage ? (
                        <Tooltip title="Đóng" placement="top">
                            <div>
                                <AiOutlineCloseSquare
                                    className="text-xl sm:text-2xl md:text-3xl opacity-40 cursor-pointer hover:opacity-60 "
                                    role="button"
                                    onClick={() => {
                                        if (state.isNewMessage) {
                                            setOneState('isNewMessage', false);
                                            setOneState('roomList', state.sourceRoomList);
                                        } else {
                                            dispatch({
                                                type: IS_NEW_MESSAGE,
                                            });
                                        }
                                    }}
                                />
                            </div>
                        </Tooltip>
                    ) : (
                        <Tooltip title="Tin nhắn mới" placement="top">
                            <div>
                                <AiOutlinePlusSquare
                                    className="text-xl sm:text-2xl md:text-3xl opacity-40 cursor-pointer hover:opacity-60 "
                                    role="button"
                                    onClick={() => {
                                        if (state.isNewMessage) {
                                            setOneState('isNewMessage', false);
                                            setOneState('roomList', state.sourceRoomList);
                                        } else {
                                            dispatch({
                                                type: IS_NEW_MESSAGE,
                                            });
                                        }
                                    }}
                                />
                            </div>
                        </Tooltip>
                    )}
                </div>
                <div className="flex items-center transition-50 my-1 pr-2">
                    {state.isNewMessage ? (
                        <div className="my-3 bg-[#8EABB4] dark:bg-[#252F3C] w-full py-2 text-white rounded-lg ">
                            <div className="flex items-start px-1 md:px-3  ">
                                <div className="text-[13px] md:text-base flex flex-wrap ">
                                    Tin nhắn mới gửi đến:{' '}
                                    {state.listResultByPeopleSearch.length > 0 &&
                                        state.listResultByPeopleSearch.map((v, k) => {
                                            if (k === v.length - 1) {
                                                return <div>{v.user.fullName}</div>;
                                            }
                                            return <div key={k}>{v.user.fullName},</div>;
                                        })}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="flex rounded-2xl md:rounded-full w-full border-[1px] border-[#8eabb4] px-1 md:px-2 my-2 ">
                            <input
                                type="text"
                                className="w-full placeholder:font-normal bg-inherit outline-none border-0 focus:ring-0 px-1 py-1 md:px-3 md:py-2 text-[13px] md:text-base  "
                                placeholder="Tìm kiếm trên Messenger...."
                            />
                        </div>
                    )}
                </div>
            </div>

            <div className="cot-trai max-h-[70vh] md:h-[67vh] overflow-x-hidden ">{colLeft()}</div>
        </div>
    );
}

export default BoxChat;
