// import React, { useEffect, useState } from "react";
// import { TiTick } from "react-icons/ti";
// import { toast } from "react-toastify";
// import LoadingSuggestion from "../../../components/Loading/loading.suggestion";

// function Suggest({ theme }) {
//   const [pLoading, setPLoading] = useState(false);
//   const [listPeople, setListPeople] = useState([]);
//   useEffect(() => {
//     //getListPeople();
//   }, []);
//   // const getListPeople = async () => {
//   //     setPLoading(true);
//   //     try {
//   //         const {data} = await autoFetch.get(`/api/auth/find-people`);
//   //         setListPeople(data.people);
//   //     } catch (error) {
//   //         console.log(error);
//   //     }
//   //     setPLoading(false);
//   // };

//   // const handleFollower = async (user) => {
//   //     try {
//   //         const {data} = await autoFetch.put(`/api/auth/user-follow`, {
//   //             userId: user._id,
//   //         });
//   //         setNameAndToken(data.user, token);
//   //         // @ts-ignore
//   //         let filtered = listPeople.filter((p) => p._id !== user._id);
//   //         // @ts-ignore
//   //         setListPeople(filtered);
//   //         getAllPosts();
//   //         toast(`Follow ${user.name} success`);
//   //     } catch (error) {
//   //         console.log(error);
//   //     }
//   // };

//   // const content = () => {
//   //     if (error) {
//   //         return (
//   //             <div className='w-full text-center text-xl font-semibold '>
//   //                 <div>No suggestion found!</div>
//   //             </div>
//   //         );
//   //     }
//   //     if (pLoading) {
//   //         return <LoadingSuggestion />;
//   //     }

//   //     if (listPeople.length) {
//   //         return (
//   //             <>
//   //                 <div className='flex items-center justify-between text-[#8e8e8e] dark:text-[] font-semibold mb-2 '>
//   //                     Suggestion to you
//   //                     <button className='text-[#262626] dark:text-[#bbbbbb] text-xs font-semibold '>
//   //                         See all
//   //                     </button>
//   //                 </div>
//   //                 {listPeople.map((p) => {
//   //                     // @ts-ignore
//   //                     if (p._id === user._id) {
//   //                         // @ts-ignore
//   //                         return <div key={p._id}></div>;
//   //                     }
//   //                     return (
//   //                         <div
//   //                             className='flex items-center  py-1.5 '
//   //                             key={
//   //                                 // @ts-ignore
//   //                                 p._id
//   //                             }>
//   //                             <div
//   //                                 className='flex items-center gap-x-1.5 '
//   //                                 role='button'
//   //                                 onClick={() => {
//   //                                     // @ts-ignore
//   //                                     navigate(`profile/${p._id}`);
//   //                                 }}>
//   //                                 <img
//   //                                     // @ts-ignore
//   //                                     src={p.image.url}
//   //                                     alt='avatar'
//   //                                     className='w-9 h-9 object-cover rounded-full  '
//   //                                 />
//   //                                 <div>
//   //                                     <div className='font-semibold text-sm flex items-center gap-x-0.5 '>
//   //                                         <span>
//   //                                             {
//   //                                                 // @ts-ignore
//   //                                                 p.name
//   //                                             }
//   //                                         </span>
//   //                                         {
//   //                                             // @ts-ignore
//   //                                             p.role === "Admin" && (
//   //                                                 <TiTick className='text-[17px] text-white rounded-full bg-sky-500 ' />
//   //                                             )
//   //                                         }
//   //                                     </div>
//   //                                     <div className='text-[12px] text-[#8e8e8e] '>
//   //                                         {
//   //                                             // @ts-ignore
//   //                                             p.username
//   //                                         }
//   //                                     </div>
//   //                                 </div>
//   //                             </div>

//   //                             <button
//   //                                 className='text-sky-600 ml-auto text-[13px] font-semibold '
//   //                                 onClick={() => handleFollower(p)}>
//   //                                 Follow
//   //                             </button>
//   //                         </div>
//   //                     );
//   //                 })}
//   //             </>
//   //         );
//   //     }
//   //     return <></>;
//   // };
//   return (
//     <div
//       className={`bg-white ${
//         !theme && "shadow-post"
//       } dark:bg-[#242526] rounded-lg py-4 px-5 md:fixed w-full md:w-[24%] mr-12 mb-4 md:mb-0 `}
//     >
//       {/* {content()} */}
//     </div>
//   );
// }

// export default Suggest;

import { Avatar, AvatarFallback, AvatarImage } from '../../../components/ui/avatar';
import { Button } from '../../../components/ui/button';
import { UserPlus } from 'lucide-react';

const suggestedUsers = [
    {
        id: '1',
        name: 'Nguyễn Văn A',
        username: '@nguyenvana',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=1',
        mutualFriends: 5,
    },
    {
        id: '2',
        name: 'Trần Thị B',
        username: '@tranthib',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=2',
        mutualFriends: 3,
    },
    {
        id: '3',
        name: 'Lê Văn C',
        username: '@levanc',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=3',
        mutualFriends: 8,
    },
    {
        id: '4',
        name: 'Phạm Thị D',
        username: '@phamthid',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=4',
        mutualFriends: 2,
    },
];

export default function Suggest() {
    return (
        <div className="py-4 space-y-4">
            {/* Suggested Friends */}
            <div className="bg-card rounded-lg p-4 shadow-sm border border-border">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-muted-foreground">Gợi ý kết bạn</h3>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-950"
                    >
                        Xem tất cả
                    </Button>
                </div>

                <div className="space-y-3">
                    {suggestedUsers.map((user) => (
                        <div key={user.id} className="flex items-center gap-3">
                            <Avatar className="w-12 h-12 cursor-pointer">
                                <AvatarImage src={user.avatar} />
                                <AvatarFallback>{user.name?.charAt(0) || 'U'}</AvatarFallback>
                            </Avatar>

                            <div className="flex-1 min-w-0">
                                <div className="font-semibold text-sm truncate cursor-pointer hover:underline">
                                    {user.name}
                                </div>
                                <div className="text-xs text-muted-foreground">{user.mutualFriends} bạn chung</div>
                            </div>

                            <Button
                                size="sm"
                                className="bg-blue-600 hover:bg-blue-700 text-white shrink-0"
                                onClick={() => console.log('Add friend:', user.id)}
                            >
                                <UserPlus className="w-4 h-4" />
                            </Button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Sponsored */}
            {/* <div className="bg-card rounded-lg p-4 shadow-sm border border-border">
                <h3 className="font-semibold text-muted-foreground mb-4">Được tài trợ</h3>
                <div className="space-y-4">
                    <a href="#" className="flex gap-3 hover:bg-muted/50 p-2 rounded-lg transition-colors">
                        <img
                            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop"
                            alt="Ad"
                            className="w-20 h-20 rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                            <div className="font-semibold text-sm">Giày thể thao cao cấp</div>
                            <div className="text-xs text-muted-foreground mt-1">sportshoes.com</div>
                        </div>
                    </a>
                </div>
            </div> */}

            {/* Online Friends */}
            <div className="bg-card rounded-lg p-4 shadow-sm border border-border">
                <h3 className="font-semibold text-muted-foreground mb-4">Người liên hệ</h3>
                <div className="space-y-2">
                    {suggestedUsers.slice(0, 3).map((user) => (
                        <a
                            key={user.id}
                            href="#"
                            className="flex items-center gap-3 hover:bg-muted/50 p-2 rounded-lg transition-colors"
                        >
                            <div className="relative">
                                <Avatar className="w-9 h-9">
                                    <AvatarImage src={user.avatar} />
                                    <AvatarFallback>{user.name?.charAt(0) || 'U'}</AvatarFallback>
                                </Avatar>
                                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-card"></span>
                            </div>
                            <span className="font-medium text-sm">{user.name}</span>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
}
