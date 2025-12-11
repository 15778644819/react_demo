import React, { useEffect, useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import "./About.scss";
import { UserOutlined } from "@ant-design/icons";
import { Input } from "antd";
import ListData from "../../components/listData.tsx";
const Home = () => {
  const { t } = useTranslation(); // 需要单独引入
  // const [listDataProps, setlistDataProps] = useState<Record<string, any>>({
  //   stage: 1, //）0未开始|1进行中|2暂停中
  //   name: "天美",
  //   tag: "王者荣耀",
  // }); //总数据
  const [TimerData, setTimerData] = useState({
    component_type: 1,
    stage: 0,
    type: 0,
    name: "甜美",
    tag: "·王者荣耀",
    text: "NGR流失访谈",
    text2: "Product",
    text3: "端游游戏体验（深圳-D1-0445）",
    list: [1, 2, 3, 4, 5, 6],
    list2: [1, 2, 3, 4, 5, 6],
    start_time: "2024-10-11 18:00:00",
    end_time: "2024-10-11 19:00:00",
    listdata: [],
  });
  const [TimerData2, setTimerData2] = useState({
    component_type: 1,
    stage: 1,
    type: 1,
    name: "甜美",
    tag: "·王者荣耀",
    text: "NGR流失访谈",
    text2: "Product",
    text3: "端游游戏体验（深圳-D1-0445）",
    list: [1, 2, 3, 4, 5, 6],
    list2: [1, 2, 3, 4, 5, 6],
    start_time: "2024-10-11 18:00:00",
    end_time: "2024-10-11 19:00:00",
    listdata: [],
  });
  const [TimerData3, setTimerData3] = useState({
    component_type: 1,
    stage: 2,
    type: 2,
    name: "甜美",
    tag: "·王者荣耀",
    text: "NGR流失访谈",
    text2: "Product",
    text3: "端游游戏体验（深圳-D1-0445）",
    list: [1, 2, 3, 4, 5, 6],
    list2: [1, 2, 3, 4, 5, 6],
    start_time: "2024-10-11 18:00:00",
    end_time: "2024-10-11 19:00:00",
    listdata: [],
  });
  // 类型2
  const [TimerData4, setTimerData4] = useState({
    component_type: 2,
    stage: 2,
    type: 2,
    name: "甜美",
    tag: "·王者荣耀",
    text: "NGR流失访谈NGR流失访谈NGR流失访谈NGR流失访谈",
    text2: "Product",
    text3: "端游游戏体验（深圳-D1-0445）",
    list: [1, 2, 3, 4, 5, 6],
    list2: [1, 2, 3, 4, 5, 6],
    listdata: [1, 2, 3, 4, 5, 6],
    start_time: "2024-10-11",
    end_time: "2024-10-11",
  });
  // 类型3
  const [TimerData5, setTimerData5] = useState({
    component_type: 3,
    stage: 2,
    type: 2,
    name: "甜美",
    tag: "·王者荣耀",
    text: "NGR流失访谈NGR流失访谈NGR流失访谈NGR流失访谈",
    text2: "Product",
    text3: "端游游戏体验（深圳-D1-0445）",
    list: [1, 2, 3, 4, 5, 6],
    list2: [1, 2, 3, 4, 5, 6],
    start_time: "2024-10-11",
    end_time: "2024-10-11",
    listdata: [],
  });
  const [TimerData6, setTimerData6] = useState({
    component_type: 3,
    stage: 2,
    type: 2,
    name: "甜美",
    tag: "·王者荣耀",
    text: "NGR流失访谈NGR流失访谈NGR流失访谈NGR流失访谈",
    text2: "Product",
    text3: "端游游戏体验（深圳-D1-0445）",
    list: [1, 2, 3, 4, 5, 6],
    list2: [1, 2, 3, 4, 5, 6],
    start_time: "2024-10-11",
    end_time: "2024-10-11",
    listdata: [],
  });
  const [TimerData7, setTimerData7] = useState({
    component_type: 3,
    stage: 2,
    type: 2,
    name: "甜美",
    tag: "·王者荣耀",
    text: "NGR流失访谈NGR流失访谈NGR流失访谈NGR流失访谈",
    text2: "Product",
    text3: "端游游戏体验（深圳-D1-0445）",
    list: [1, 2, 3, 4, 5, 6],
    list2: [1, 2, 3, 4, 5, 6],
    start_time: "2024-10-11",
    end_time: "2024-10-11",
  });
  const [TimerData8, setTimerData8] = useState({
    component_type: 3,
    stage: 2,
    type: 2,
    name: "甜美",
    tag: "·王者荣耀",
    text: "NGR流失访谈NGR流失访谈NGR流失访谈NGR流失访谈",
    text2: "Product",
    text3: "端游游戏体验（深圳-D1-0445）",
    list: [1, 2, 3, 4, 5, 6],
    list2: [1, 2, 3, 4, 5, 6],
    start_time: "2024-10-11",
    end_time: "2024-10-11",
    listdata: [],
  });
  return (
    <div className="About">
      <div className="header"></div>
      <div className="content">
        <div className="content_box">
          <div className="title">
            <div>我的座谈会（999）</div>
            <Input
              classNames="title_serch custom-input"
              size="large"
              placeholder="请输入关键词"
              prefix={<UserOutlined />}
              style={{
                borderRadius: "2px",
                backgroundColor: "#f5f5f5",
                width: "220px",
                height: "40px",
              }}
            />
          </div>

          <ListData data={TimerData} className="custom-list" />
          <ListData data={TimerData2} className="custom-list" />
          <ListData data={TimerData3} className="custom-list" />
          <ListData data={TimerData4} className="custom-list" />
          <ListData data={TimerData5} className="custom-list" />
          <ListData data={TimerData6} className="custom-list" />
          <ListData data={TimerData7} className="custom-list" />
          <ListData data={TimerData8} className="custom-list" />
        </div>
      </div>
    </div>
  );
};

export default Home;
