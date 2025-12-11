import { useEffect } from "react";
import "./App.css";
import "@/styles/en.scss";
import "@/styles/ar.scss";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useGlobalConfig } from "./utils/GlobalConfigContext";

// import Home from "./pages/Home";
import About from "./pages/About";
function App() {
  const globalConfig = useGlobalConfig();

  const DynamicTitle = () => {
    const { i18n } = useTranslation();

    useEffect(() => {
      // 获取URL中的查询参数langranking_box_bg
      let title: string = "Treasure of Mysterious Cave"; // 默认标题
      // 根据lang值设置标题
      if (globalConfig.lang === 1) {
        title = "Treasure of Mysterious Cave"; // 英文标题
        i18n.changeLanguage("en");
      } else if (globalConfig.lang === 2) {
        title = "كنز الكهف الغامض"; // 阿拉伯语标题
        i18n.changeLanguage("ar");
      }

      // 设置页面标题
      document.title = title;
    }, [i18n.language]);

    return null; // 该组件用于设置标题，不渲染任何内容
  };

  return (
    <>
      <Router>
        {/* <DynamicTitle /> 放在全局路由中 */}
        <Routes>
          <Route path="/" element={<About />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
