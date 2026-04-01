import { useState, useEffect } from "react";
import ReactDOM from "react-dom";
import { FaXmark } from "react-icons/fa6";

import { cancelFriend } from "../../../sockets/friend.socket";

import * as UsersService from "../../../services/users.services";

function FormRequestFriend({ setOpenRequestFriend }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const res = await UsersService.getRequestFriends();
      setData(res);
    };
    fetch();
  }, []);
  console.log("data", data);

  const handleCancelFriend = (userId) => {
    console.log("Cancel friend", userId);
    cancelFriend(userId);
  };

  return ReactDOM.createPortal(
    <div
      className="fixed inset-0 w-full h-full flex justify-center items-center z-[2147483647]"
      style={{
        backgroundColor: "rgba(0, 0, 0, 0.3)",
      }}
      onClick={() => setOpenRequestFriend(false)}
    >
      <div
        className="w-[480px] h-[360px] bg-white text-black px-4 py-4 rounded-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative border-b border-[#888]/40">
          <h2 className="text-center text-lg pb-2 font-weight">
            Lời mời đã gửi
          </h2>
          <button
            onClick={() => setOpenRequestFriend(false)}
            className="absolute top-[-3px] right-[-3px] cursor-pointer px-2 py-1 text-xl"
          >
            <FaXmark />
          </button>
        </div>
        <div>
          {data.length > 0 ? (
            <div className="py-2 max-h-[250px] overflow-auto">
              {data.map((u) => (
                <div
                  key={u._id}
                  className="flex justify-between items-center px-2 py-3 hover:bg-[#444]/10 cursor-pointer rounded-md"
                >
                  <div className="flex items-center gap-x-2">
                    <img
                      src={u.avatar}
                      alt="avatar"
                      className="w-[28px] h-[28px] rounded-full object-cover"
                    />
                    <p className="text-sm font-semibold">{u.fullName}</p>
                  </div>
                  <button
                    className="px-2 py-1 text-sm border border-[#333]/50 rounded-sm transition-20 hover:bg-red-500/90 hover:text-white hover:border-red-500"
                    onClick={() => handleCancelFriend(u._id)}
                  >
                    Hủy lời mời
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-3 flex justify-center align-center text-base font-medium">
              Lời mời kết bạn của bạn sẽ hiển thị ở đây.
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

export default FormRequestFriend;
