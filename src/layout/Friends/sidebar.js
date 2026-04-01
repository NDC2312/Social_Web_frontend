import { useState } from "react";

import { FaUserFriends, FaUserPlus, FaUserCheck } from "react-icons/fa";
import { FaUserGraduate, FaUserPen } from "react-icons/fa6";
import { IoIosArrowForward } from "react-icons/io";
import { useSelector } from "react-redux";

import { NavLink, useNavigate } from "react-router-dom";

import config from "../../config";
import FormRequestFriend from "../../pages/Friends/Request";

const listFriend = [
  {
    title: "Trang chủ",
    icon: <FaUserFriends />,
    // iconMore: <IoIosArrowForward />,
    path: config.routes.friends,
  },
  {
    title: "Lời mời kết bạn",
    icon: <FaUserPlus />,
    iconMore: <IoIosArrowForward />,
    badge: 1,
    path: config.routes.friendsAccept,
    children: [
      {
        title: "Lời mời đã gửi",
        icon: "",
        iconMore: "",
      },
    ],
  },
  {
    title: "Gợi ý",
    icon: <FaUserPen />,
    iconMore: <IoIosArrowForward />,
    path: config.routes.friendsSuggest,
  },
  {
    title: "Tất cả bạn bè",
    icon: <FaUserCheck />,
    iconMore: <IoIosArrowForward />,
    path: config.routes.friendsList,
  },
];

function Sidebar() {
  const navigate = useNavigate();
  const friend = useSelector((state) => state.friends);
  // console.log("friend: ", friend);

  const [openMenu, setOpenMenu] = useState(null);
  const [openRequestFriend, setOpenRequestFriend] = useState(false);

  const handleParentClick = (index, item) => {
    navigate(item.path);
    if (item.children) {
      setOpenMenu(openMenu === index ? null : index);
    } else {
      setOpenMenu(null);
    }
  };

  const handleOpenRequestFriend = () => {
    setOpenRequestFriend(!openRequestFriend);
  };

  // console.log("openRequestFriend", openRequestFriend);

  return (
    <div className="border-r border-[#333]/10 h-full md:px-2 py-2 md:py-[10px]">
      <div className="px-3">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">Bạn bè</h2>
          <div className="text-xl">
            <FaUserGraduate />
          </div>
        </div>
      </div>

      <div className="mt-3 pr-2">
        {listFriend.map((u, i) => (
          <div key={i}>
            <NavLink
              to={u.path}
              onClick={(e) => {
                if (u.children) {
                  e.preventDefault();
                }
                handleParentClick(i, u);
              }}
              end={u.path === config.routes.friends}
              className={({ isActive }) =>
                `flex px-2 py-3 rounded-lg hover:bg-[#444]/10 cursor-pointer
              ${isActive || openMenu === i ? "bg-[#444]/10 text-blue-500" : ""}`
              }
            >
              <div className="w-full flex items-center justify-between">
                <div className="flex items-center gap-x-2">
                  <div className="text-xl">{u.icon}</div>
                  <div className="flex items-center gap-x-1">
                    <div className="text-base">{u.title}</div>
                    {u?.badge && (
                      <span className="bg-red-500 w-[18px] h-[18px] flex items-center justify-center text-white rounded-full text-[12px] font-bold">
                        {friend.acceptCount}
                      </span>
                    )}
                  </div>
                </div>
                {u.iconMore && (
                  <span
                    className={`transition-20 ${
                      openMenu === i ? "rotate-90" : ""
                    }`}
                  >
                    {u.iconMore}
                  </span>
                )}
              </div>
            </NavLink>
            {openMenu === i && u.children && (
              <div
                className={`block w-full space-y-1 overflow-hidden transition-50 ${
                  openMenu === i ? "h-auto opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                {u.children.map((child, ci) => (
                  <button
                    key={ci}
                    onClick={() => handleOpenRequestFriend()}
                    className="cursor-pointer w-full text-left pl-9 py-2 rounded-md hover:bg-[#444]/10"
                  >
                    {child.title}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
        {openRequestFriend && (
          <FormRequestFriend setOpenRequestFriend={setOpenRequestFriend} />
        )}
      </div>
    </div>
  );
}

export default Sidebar;
