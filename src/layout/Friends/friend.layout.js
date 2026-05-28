// import React from "react";
// import Header from "../components/Header";
// import Sidebar from "./sidebar";
// import { useState, useEffect } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { Outlet } from "react-router-dom";

// import * as UserService from "../../services/users.services";
// import { listenFriendEvent } from "../../sockets/friend.socket";
// import {
//   updateAcceptFriendCount,
//   addFriendRequest,
// } from "../../store/friendSlice";

// function FriendLayout({ children }) {
//   const { theme } = useSelector((state) => state.theme);
//   const user = useSelector((state) => state.user);
//   const dispatch = useDispatch();
//   const [page, setPage] = useState(1);
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     // console.log("listen");
//     listenFriendEvent({
//       onLengthChange: (data) => dispatch(updateAcceptFriendCount(data)),
//       onInfoChange: (data) => dispatch(addFriendRequest(data)),
//     });
//   }, [dispatch]);

//   // console.log(users);
//   return (
//     <div className="min-h-screen flex flex-col overflow-x-hidden">
//       <Header user={user} />
//       <div className="pt-[38px] md:pt-[59px]">
//         <div className="w-screen h-[calc(100vh-59px)] grid grid-cols-11 relative">
//           <div className="col-span-11 md:col-span-2 h-full sticky top-[59px] order-1">
//             <Sidebar />
//           </div>
//           <div className="bg-white col-span-11 md:col-span-9 h-full overflow-y-auto shrink-0 px-3 py-2 md:py-[10px] order-2">
//             <Outlet />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default FriendLayout;
