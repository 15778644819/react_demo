// components/ListData/index.tsx
import React from "react";
import "./listData.scss";
import { EllipsisOutlined, RightCircleOutlined } from "@ant-design/icons";

// 定义数据类型
interface TimerData {
  component_type: number;
  stage: number; // 0未开始|1进行中|2暂停中
  type: number; //0进入直播|1继续直播|2开始直播
  name: string;
  tag: string;
  text: string;
  text2: string;
  text3: string;
  list: any[];
  list2: any[];
  start_time: string;
  end_time: string;
  listdata: null | any[];
  onEnd?: () => void; // 倒计时结束的回调
}

// 定义 Props 类型
interface ListDataProps {
  data: TimerData;
  onItemClick?: (item: TimerData, index: number) => void;
  className?: string;
}

const ListData: React.FC<ListDataProps> = ({ data, className = "" }) => {
  if (!data) {
    return <div className={`list_data empty ${className}`}>暂无数据</div>;
  }

  const getStageText = (stage: number) => {
    switch (stage) {
      case 0:
        return "未开始";
      case 1:
        return "进行中";
      case 2:
        return "暂停中";
      default:
        return "未知状态";
    }
  };
  const typeData = (stage: number) => {
    switch (stage) {
      case 0:
        return "进入直播";
      case 1:
        return "继续直播";
      case 2:
        return "开始直播";
      default:
        return "未知状态";
    }
  };

  return (
    <div className={`list_data ${className}`}>
      <div className="list_data_box">
        <div className="data_type">
          {data.component_type === 1 ? getStageText(data.stage) : null}
        </div>
        <div
          className={`icon_lifet icon_lifet${data.stage} component_type${data.component_type}`}
        ></div>
        <div className="data_icon">
          {data.component_type !== 1 ? <RightCircleOutlined /> : null}
        </div>
        <div className="data_box_left">
          <div className="left_top">
            <div>{data.name}</div>
            <div>{data.tag}</div>
          </div>
          {data.component_type === 1 ? (
            <div className="left_conter">
              <div>{data.text}</div>
              <div className="icon">{">>"}</div>
              <div>{data.text2}</div>
            </div>
          ) : (
            <div className="left_conter left_conter2">
              <div>{data.text}</div>
            </div>
          )}
          <div className="left_bottom">
            <div>
              创建者：
              {data.list.slice(0, 4).map((item, index) => (
                <div className={`image image${index}`} key={index}>
                  {item}
                </div>
              ))}
              {data.list.length > 4 && (
                <div className="image remaining">+{data.list.length - 4}</div>
              )}
            </div>
            <div>
              协作者：
              {data.list2.slice(0, 4).map((item, index) => (
                <div className={`image image${index}`} key={index}>
                  {item}
                </div>
              ))}
              {data.list2.length > 4 && (
                <div className="image remaining">+{data.list2.length - 4}</div>
              )}
            </div>
          </div>
        </div>
        <div
          className={`data_box_conter data_box_conter${data.component_type}`}
        >
          {(() => {
            if (data.component_type === 1) {
              return (
                <>
                  <div className="start_time">{data.start_time}</div>
                  <div className="icon">|</div>
                  <div className="end_time">{data.end_time}</div>
                </>
              );
            } else if (data.component_type === 2 || data.component_type === 3) {
              return (
                <div className={``}>
                  {data.start_time} or {data.end_time}
                </div>
              );
            }
            return null; // 其他情况
          })()}
        </div>

        <div className={`data_box_conter_2 time_style${data.component_type}`}>
          {data.text3}
        </div>
        {data.component_type === 1 && (
          <div className={`data_box_right data_box_right${data.type}`}>
            {typeData(data.type)}
          </div>
        )}
        <div className="list_data_icon">
          <EllipsisOutlined />
        </div>
      </div>
      <div className="list_data_style">
        {(() => {
          if (data.component_type === 2 && data.listdata?.length) {
            return data.listdata.map((item, index) => {
              return <div key={index}>{item}</div>;
            });
          }
          return null;
        })()}
      </div>
    </div>
  );
};

export default ListData;
