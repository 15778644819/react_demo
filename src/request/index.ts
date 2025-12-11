// src/request.ts
import axios, { AxiosRequestConfig, AxiosResponse } from "axios";
const token = localStorage.getItem("token") || "";
const apiUrl = import.meta.env.VITE_API_BASE_URL;
// console.log(globalConfig, "apiUrl");

// 创建 Axios 实例
const API_URL = apiUrl || "https://test2.goldenld.com"; // 如果 .env 没有该值，使用默认的 URL

const request = axios.create({
  baseURL: API_URL, // 基础 URL，可以修改
  timeout: 10000, // 超时设置
  headers: {
    "Content-Type": "application/json",
    Authorization: token ? `ludo ${token}` : "",
  },
});

// 请求拦截器：处理请求时的参数和 Token
request.interceptors.request.use(
  (config: AxiosRequestConfig | any) => {
    // 可以在这里添加 Authorization header 或其他请求前操作
    // 例如：const token = localStorage.getItem('token');
    // if (token) config.headers['Authorization'] = `Bearer ${token}`;
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器：处理响应的结果和错误
request.interceptors.response.use(
  (response: AxiosResponse) => {
    // 可以在这里对响应数据进行预处理
    return response.data; // 返回数据部分，直接拿到响应数据
  },
  (error) => {
    // 统一处理错误， 比如：403、404 错误
    if (error.response) {
      // 响应失败的情况下错误提示或日志
      console.error(`Error ${error.response.status}: ${error.response.data}`);
    } else {
      console.error("Network error:", error.message);
    }
    return Promise.reject(error);
  }
);

export default request;
