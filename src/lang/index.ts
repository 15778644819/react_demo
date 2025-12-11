import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import enTranslation from "./en"; // 英文翻译文件
import arTranslation from "./ar"; // 中文翻译文件

// i18n 配置
i18n
  .use(initReactI18next) // 引入 react-i18next 插件
  .init({
    resources: {
      en: { translation: enTranslation },
      ar: { translation: arTranslation },
    },
    returnObjects: true, // 允许返回对象
    lng: "en", // 默认语言
    fallbackLng: "en", // 如果没有找到语言资源则回退到英文
    interpolation: {
      escapeValue: false, // react 已经防止了 xss，默认值是 false
    },
  });

export default i18n;
