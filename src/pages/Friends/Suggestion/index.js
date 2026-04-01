import Form from "../form";
import { useEffect, useState } from "react";

import socket from "../../../config/socket";
import * as UserService from "../../../services/users.services";

function Suggestion() {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    const getAllUsers = async () => {
      const res = await UserService.getNotFriends();
      setUsers(res);
    };
    getAllUsers();
  }, []);
  return (
    <>
      <Form data={users} type="suggestion" />
    </>
  );
}

export default Suggestion;
