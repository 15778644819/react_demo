// components/ListData/index.tsx
import React from "react";
import "./ListData.scss";

// 定义数据类型
interface TimerData {
  stage: number; // 0未开始|1进行中|2暂停中
  name: string;
  tag: string;
  onEnd?: () => void; // 倒计时结束的回调
}

// 定义 Props 类型
interface ListDataProps {
  data: TimerData[];
  onItemClick?: (item: TimerData, index: number) => void;
  className?: string;
}

const ListData: React.FC<ListDataProps> = ({
  data = [],
  onItemClick,
  className = "",
}) => {
  if (data.length === 0) {
    return <div className={`list-data empty ${className}`}>暂无数据</div>;
  }

  return (
    <div className={`list-data ${className}`}>
      123
    </div>
  );
};

export default ListData;
