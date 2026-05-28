// import { useState } from "react";

// import {
//   addFriend,
//   acceptFriend,
//   refuseFriend,
// } from "../../sockets/friend.socket";

// function Form({ type = "", data }) {
//   const [disableButtons, setDisableButton] = useState({});

//   const handleButton = async (userId, action) => {
//     console.log(userId);
//     if (type === "suggestion") {
//       console.log("add friend");
//       addFriend(userId);
//       setDisableButton((prev) => ({ ...prev, [userId]: "sent" }));
//     } else if (type === "accept") {
//       if (action === "accept") {
//         console.log("accept");
//         acceptFriend(userId);
//         setDisableButton((prev) => ({ ...prev, [userId]: "accept" }));
//       } else if (action === "refuse") {
//         console.log("refuse");
//         refuseFriend(userId);
//         setDisableButton((prev) => ({ ...prev, [userId]: "refuse" }));
//       }
//     }
//   };
//   console.log("disableButtons", disableButtons);
//   // console.log("data", data);
//   return (
//     <div className="relative py-3 pb-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 z-50">
//       {data.map((u, i) => {
//         const status = disableButtons[u._id];
//         return (
//           <div
//             key={i}
//             className="border border-[#333]/10 rounded-lg overflow-hidden"
//           >
//             <img
//               alt={u.fullName}
//               src={u.avatar}
//               className="w-full h-[210px] object-cover cursor-pointer"
//             />
//             <div className="px-2 py-2">
//               <div>{u.fullName}</div>
//               <div className="my-1 flex flex-col gap-y-1 w-full text-sm">
//                 {/* SUGGESTION */}
//                 {type === "suggestion" && (
//                   <button
//                     onClick={(e) => handleButton(u._id)}
//                     className={`${
//                       status === "sent"
//                         ? "bg-[#333]/20 cursor-not-allowed text-black/80"
//                         : "bg-blue-500 text-white"
//                     } py-2 rounded-lg `}
//                     disabled={status === "sent"}
//                   >
//                     {status === "sent" ? "Đã gửi lời mời" : "Thêm bạn bè"}
//                   </button>
//                 )}
//                 {/* ACCEPT */}
//                 {type === "accept" && (
//                   <div className="my-1 flex flex-col gap-y-1 w-full text-sm">
//                     {status !== "refuse" && (
//                       <button
//                         onClick={(e) => handleButton(u._id, "accept")}
//                         className={`py-2 rounded-lg ${
//                           status === "accept"
//                             ? "bg-[#333]/20 cursor-not-allowed text-black/80"
//                             : "bg-blue-500 text-white"
//                         }`}
//                         disabled={status === "accept"}
//                       >
//                         {status === "accept" ? "Đã xác nhận" : "Xác nhận"}
//                       </button>
//                     )}
//                     {status !== "accept" && (
//                       <button
//                         onClick={(e) => handleButton(u._id, "refuse")}
//                         className={`bg-[#333]/10 py-2 rounded-lg text-black/80 ${
//                           status === "refuse" ? "cursor-not-allowed" : ""
//                         }`}
//                         disabled={status === "refuse"}
//                       >
//                         {status === "refuse" ? "Đã từ chối" : "Từ chối"}
//                       </button>
//                     )}
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// export default Form;
