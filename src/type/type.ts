// 定义类型文件
export interface ApiResponse {
  code: number;
  message: string;
  data: any; // 可以根据具体情况再调整这个类型
}
export interface DateShowType {
  text: string;
  timeText: string;
  time: string;
  btnText: string;
  url: string;
}

