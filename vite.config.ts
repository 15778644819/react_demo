import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { visualizer } from "rollup-plugin-visualizer";

const isProduction = process.env.NODE_ENV === "production";
const isStage = process.env.NODE_ENV === "stage";
export default defineConfig({
  base: "./",
  plugins: [
    react(), // Vite 的 React 插件
    visualizer({
      // filename: "./dist/stats.html", // 生成打包分析文件
      // open: true, // 打包完成后自动打开
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"), // 设置路径别名
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@/styles/variables" as *;`, // 自动引入 SCSS 全局变量
      },
    },
  },
  build: {
    outDir: isProduction
      ? "dist/Treasure_of_Mysterious_Cave_23_10"
      : isStage
      ? "dist/Treasure_of_Mysterious_Cave_23_10"
      : "dist", // 根据环境设置输出目录
    assetsDir: "assets", // 指定生成静态资源的存放路径
    sourcemap: false, // 是否生成 source map
    terserOptions: {
      compress: {
        drop_console: isProduction, // 生产环境移除 console
        drop_debugger: isProduction, // 生产环境移除 debugger
        passes: 2, // 提高压缩效果
      },
    },
    rollupOptions: {
      output: {
        manualChunks: {
          // 拆分依赖包
          react: ["react", "react-dom"],
        },
        // 针对不同类型的文件做拆分
        assetFileNames: (assetInfo: any) => {
          const extType = assetInfo.name.split(".").pop();
          if (extType === "css") {
            return "assets/css/[name].[hash][extname]"; // CSS 文件
          } else if (extType === "js") {
            return "assets/js/[name].[hash][extname]"; // JS 文件
          } else {
            return "assets/other/[name].[hash][extname]"; // 其他类型文件
          }
        },
        chunkFileNames: "assets/js/[name].[hash].js", // 块文件的命名规则
        entryFileNames: "assets/js/[name].[hash].js", // 入口文件的命名规则
      },
    },
  },
  server: {
    host: true, // 允许外部设备访问
    port: 5173, // 本地开发服务器的端口号
    open: true, // 启动开发服务器时自动打开浏览器页面
    // proxy: {
    //   // 代理配置示例
    //   "/api": {
    //     target: "http://localhost:3000",
    //     changeOrigin: true,
    //     rewrite: (path) => path.replace(/^\/api/, ""),
    //   },
    // },
  },
});
