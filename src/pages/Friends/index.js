import { Link, useLocation } from "react-router-dom";
import { background1 } from "../../utils/background";
import { useSelector } from "react-redux";
import { useEffect } from "react";

import config from "../../config";
import socket from "../../config/socket";

function Friends() {
  const location = useLocation();
  const data = {
    requestFriends: [
      {
        img: "",
        name: "Tran Nhat Nam",
      },
      {
        img: "",
        name: "Tran Nhat Nam",
      },
      {
        img: "",
        name: "Tran Nhat Nam",
      },
      {
        img: "",
        name: "Tran Nhat Nam",
      },
      {
        img: "",
        name: "Tran Nhat Nam",
      },
    ],
    suggestFriends: [
      {
        img: "",
        name: "Tran Nhat Nam 1",
      },
      {
        img: "",
        name: "Tran Nhat Nam 1",
      },
      {
        img: "",
        name: "Tran Nhat Nam 1",
      },
      {
        img: "",
        name: "Tran Nhat Nam 1",
      },
      {
        img: "",
        name: "Tran Nhat Nam 1",
      },
    ],
  };

  const requestFriends = () => {
    return (
      <div className="relative py-3 pb-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {data.requestFriends.map((u, i) => {
          return (
            <div
              key={i}
              className="border border-[#333]/10 rounded-lg overflow-hidden"
            >
              <img
                alt=""
                src="https://scontent.fsgn21-1.fna.fbcdn.net/v/t1.30497-1/453178253_471506465671661_2781666950760530985_n.png?stp=dst-png_s240x240&_nc_cat=1&ccb=1-7&_nc_sid=136b72&_nc_eui2=AeFLE4bFAqksi4ydOk2jkcb7Wt9TLzuBU1Ba31MvO4FTULL1_Jr7LIbdG_EPBGq3FxZpeNUN6Gx36KINYsm57C4b&_nc_ohc=TSb-2PSjh48Q7kNvwEmZYvG&_nc_oc=AdnssHye-53A8KAmYBmnruSkCturJlEm0ibYH_ArN_2aD8Ny1IIs2D3BNuBmMivR4bw&_nc_zt=24&_nc_ht=scontent.fsgn21-1.fna&oh=00_AfTkXFDm7QS8NjRac7RE3YcYclW1pqGdviSMQtxvjxMISg&oe=68B55F3A"
                className="w-full"
              />
              <div className="px-2 py-2">
                <div>{u.name}</div>
                <div className="my-1 flex flex-col gap-y-1 w-full text-sm">
                  <button className="bg-blue-500 py-2 rounded-lg text-white">
                    Xác nhận
                  </button>
                  <button className="bg-[#333]/10 py-2 rounded-lg text-black/80">
                    Từ chối
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };
  const suggestFriends = () => {
    return (
      <div className="relative py-2 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {data.suggestFriends.map((u, i) => {
          return (
            <div
              key={i}
              className="border border-[#333]/10 rounded-lg overflow-hidden"
            >
              <img
                alt=""
                src="https://scontent.fsgn21-1.fna.fbcdn.net/v/t1.30497-1/453178253_471506465671661_2781666950760530985_n.png?stp=dst-png_s240x240&_nc_cat=1&ccb=1-7&_nc_sid=136b72&_nc_eui2=AeFLE4bFAqksi4ydOk2jkcb7Wt9TLzuBU1Ba31MvO4FTULL1_Jr7LIbdG_EPBGq3FxZpeNUN6Gx36KINYsm57C4b&_nc_ohc=TSb-2PSjh48Q7kNvwEmZYvG&_nc_oc=AdnssHye-53A8KAmYBmnruSkCturJlEm0ibYH_ArN_2aD8Ny1IIs2D3BNuBmMivR4bw&_nc_zt=24&_nc_ht=scontent.fsgn21-1.fna&oh=00_AfTkXFDm7QS8NjRac7RE3YcYclW1pqGdviSMQtxvjxMISg&oe=68B55F3A"
                className="w-full"
              />
              <div className="px-2 py-2">
                <div>{u.name}</div>
                <div className="my-1 flex flex-col gap-y-1 w-full text-sm">
                  <button className="bg-blue-500 py-2 rounded-lg text-white">
                    Xác nhận
                  </button>
                  <button className="bg-[#333]/10 py-2 rounded-lg text-black/80">
                    Từ chối
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const home = () => {
    return (
      <div>
        <div className="border-b border-[#333]/20">
          <div className="flex items-center justify-between">
            <h3 className="text-xl">Lời mời kết bạn</h3>
            <Link to="" className="text-sm text-blue-600">
              Xem tất cả
            </Link>
          </div>
          {requestFriends()}
        </div>
        <div className="mt-3 ">
          <div className="flex items-center justify-between">
            <h3 className="text-xl">Những người bạn có thể biết</h3>
            <Link to="" className="text-sm text-blue-600">
              Xem tất cả
            </Link>
          </div>
          {suggestFriends()}
        </div>
      </div>
    );
  };
  console.log("Path hiện tại:", location.pathname);

  useEffect(() => {
    socket.on("connect", () => {
      console.log("oke");
    });
    socket.emit("CLIENT_ADD_FRIEND", "685e3ccb41b84fc3cfda9b51");
  }, []);
  return <div></div>;
}

export default Friends;
