import Form from "../form";
import { useEffect, useState } from "react";

import socket from "../../../config/socket";
import * as UserService from "../../../services/users.services";

function ListFriends() {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    const getAllUsers = async () => {
      const res = await UserService.getListFriends();
      setUsers(res);
    };
    getAllUsers();
  }, []);
  return (
    <>
      <Form data={users} type="ListFriends" />
    </>
  );
}

export default ListFriends;
