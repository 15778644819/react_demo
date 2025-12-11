// src/api.ts
import axiosInstance from "./index";
import { ApiResponse } from '../type/type'; // 根据你的目录结构调整路径
export const API = {
  // 获取管理员概览数据 (GET)
  adminDataApi(data: any) {
    return axiosInstance.get("/h5/country_admin/overview", { params: data });
  },

  // 获取投票记录 (GET)
  adminVoteListaApi(data: any) {
    return axiosInstance.get("/h5/country_admin/vote/list", { params: data });
  },

  // 获取用户投票数据 (GET)
  adminVoteUseDataaApi(data: any) {
    return axiosInstance.get("/h5/country_admin/vote/list", { params: data });
  },

  // 请求数据 (POST)
  getDataApi(data: any): Promise<ApiResponse> {
    return axiosInstance.post("/h5/common/ranking/act", data);
  },
};
