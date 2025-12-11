// src/utils/commonUtils.ts

// 检测是否为阿拉伯字符
export const isArabic = (str: string): boolean => {
  return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/g.test(
    str
  );
};

// 跳转到个人主页方法
export const toHomePages = (uid: string) => {
  console.log(uid, "点击了");
  var u = navigator.userAgent;
  // var app = navigator.appVersion;
  var app: void | any = navigator.appVersion;
  console.log(app, "点击了");
  let isAndroid = u.indexOf("Android") > -1 || u.indexOf("Linux") > -1;
  let isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/);

  if (isAndroid) {
    // 在 Android WebView 环境中调用
    (window as any).AndroidWebView.toHomePage(uid);
  }
  if (isIOS) {
    // 在 iOS WebView 环境中调用
    (window as any).webkit.messageHandlers.toHomePage.postMessage({
      uid: uid,
    });
  }
};
// 判断是否是ios手机
export const isIosFun = () => {
  var u = navigator.userAgent;
  // var app = navigator.appVersion;
  var app: void | any = navigator.appVersion;
  console.log(app, "点击了");
  let isAndroid = u.indexOf("Android") > -1 || u.indexOf("Linux") > -1;
  let isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/);

  if (isAndroid) {
    // 在 Android WebView 环境中调用
    return false;
  }
  if (isIOS) {
    // 在 iOS WebView 环境中调用
    return true;
  }
};

// 转换单位
export const unitConversion = (value: any) => {
  // 转换为数值类型
  const num = typeof value === "string" ? parseFloat(value) : value;

  // 处理无效数值
  if (typeof num !== "number" || isNaN(num)) {
    return value; // 保持原始值
  }

  // 百万级转换 (≥1,000,000)
  if (num >= 1000000) {
    const scaled = num / 1000000;
    // 使用默认的1位小数精度 (Math.floor(scaled * 10) / 10)
    return Math.floor(scaled * 10) / 10 + "M";
  }

  // 千级转换 (≥1,000)
  else if (num >= 1000) {
    const scaled = num / 1000;
    // 使用默认的1位小数精度 (Math.floor(scaled * 10) / 10)
    return Math.floor(scaled * 10) / 10 + "K";
  }

  // 保持原值
  return num;
};
export const isObject = (data: any): boolean => {
  return data !== null && typeof data === "object";
};
