import httpRequest from "../config/axios";

// LIST user in admin

// client
export const createPost = async (data) => {
  try {
    const res = await httpRequest.post("/post/create", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return res.data;
  } catch (error) {}
};
