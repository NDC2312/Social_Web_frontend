import axios from "axios";
import Cookies from "js-cookie";
import { toast } from "react-toastify";

const httpRequest = axios.create({
  baseURL: "http://localhost:5000/api/v1",
  // baseURL: 'https://be-drink.vercel.app/api/v1',
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor để thêm token vào header
httpRequest.interceptors.request.use(
  (config) => {
    const token = Cookies.get("tokenUser");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// // Interceptor để xử lý lỗi phản hồi
httpRequest.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        Cookies.remove("tokenUser");
        toast.error("Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại!");
      }
    } else {
      toast.error("Lỗi kết nối tới server.");
    }
    return Promise.reject(error);
  }
);

export default httpRequest;
