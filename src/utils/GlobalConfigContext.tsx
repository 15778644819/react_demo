import React, { createContext, ReactNode, useContext, useMemo } from "react";

// 从你的配置模块中导入配置解析函数
import globalConfig, { getGlobalConfig } from "./globalConfig";

// 定义类型
type GlobalConfigType = typeof globalConfig;

// 创建 Context
const GlobalConfigContext = createContext<GlobalConfigType | null>(null);

// Provider Component
export const GlobalConfigProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // 从解析逻辑中获取全局配置
  const config = useMemo(() => getGlobalConfig(), []);

  return (
    <GlobalConfigContext.Provider value={config}>
      {children}
    </GlobalConfigContext.Provider>
  );
};

// 自定义 Hook，方便获取配置
export const useGlobalConfig = (): GlobalConfigType => {
  const context = useContext(GlobalConfigContext);
  if (!context) {
    throw new Error("useGlobalConfig must be used within a GlobalConfigProvider");
  }
  return context;
};
