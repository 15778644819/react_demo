function getQueryVariable(variable: string): string | null {
  const query = window.location.search.substring(1);
  const vars = query.split("&");
  for (let i = 0; i < vars.length; i++) {
    const pair = vars[i].split("=");
    if (pair[0] === variable) {
      return decodeURIComponent(pair[1]);
    }
  }
  return null;
}

// 解析 URL 参数
const _lan = getQueryVariable("lang");
const _token = getQueryVariable("token");
const _uid = getQueryVariable("uid");
const _area = getQueryVariable("area");

const globalConfig = {
  token: _token || "", // 默认空字符串
  uid: _uid || "", // 默认空字符串
  // lang: +_lan ? Number(_lan) : 2, // 默认语言：2（阿拉伯语）
  lang: _lan && !isNaN(Number(_lan)) ? Number(_lan) : 2,
  area: _area || "", // 默认地区
  langType: { 1: "zh", 2: "ar", 3: "en" }, // 英语、阿语、土语
  act_name: "treasure_mysterious_cave_2025",
  // act_name: "king_blizzard_2025",
};
localStorage.setItem("token", globalConfig.token);
// 提供获取全局配置的方法
export const getGlobalConfig = () => globalConfig;

export default globalConfig;
