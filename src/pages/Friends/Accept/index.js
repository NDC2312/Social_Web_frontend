import Form from "../form";
import { useEffect, useState } from "react";

import * as UserService from "../../../services/users.services";

function Accept() {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    const getAllUsers = async () => {
      const res = await UserService.getAcceptFriends();
      setUsers(res);
    };
    getAllUsers();
  }, []);
  // console.log(users);
  return (
    <>
      {users.length > 0 ? (
        <div className="relative z-10">
          <div className="flex items-center gap-x-2">
            <h3 className="text-xl">Lời mời kết bạn</h3>
            <div className="text-sm font-medium">
              | {users.length || 0} lời mời kết bạn
            </div>
          </div>
          <Form data={users} type="accept" />
        </div>
      ) : (
        <div>
          <h3>Không có lời mời kết bạn</h3>
        </div>
      )}
    </>
  );
}

export default Accept;
