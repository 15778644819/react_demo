import React from "react";
import ReactPlayer from "react-player";

interface VideoPlayerProps {
  videoUrl: string; // 视频地址
  autoplay?: boolean; // 是否自动播放
  loop?: boolean; // 是否循环播放
  muted?: boolean; // 是否静音
}


const VideoPlayer: React.FC<VideoPlayerProps> = ({
  videoUrl,
  autoplay = true, // 默认自动播放
  loop = true, // 默认循环播放
  muted = true, // 默认静音，以通过自动播放限制
}) => {
  return (
    <div className="video-player-container"> {/* 确保宽高比 */}
      <ReactPlayer
        className="video-player" // 自定义样式类名
        url={videoUrl} // 动态传入的视频地址
        playing={autoplay} // 动态控制自动播放
        muted={muted} // 设置静音
        controls={false} // 显示播放控制条
        loop={loop} // 动态控制循环播放
        light={false}
        webkit-playsinline="true"
        playsinline
        style={{
          objectFit: "contain", // 维持图片/视频比例不被拉伸
          pointerEvents: "none", // 禁止用户交互
          overflow: 'hidden', /* 重要 */
        }}
      />
    </div>
  );
};
export default VideoPlayer;
