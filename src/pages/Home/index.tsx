import { useState, useEffect, useMemo, useRef, type TouchEvent } from "react";
import { Trans, useTranslation } from "react-i18next";
import { useGlobalConfig } from "../../utils/GlobalConfigContext";
import { Popup, CenterPopup, Image } from "antd-mobile"; // antd组件
import {
  isObject,
  isArabic,
  toHomePages,
  unitConversion,
  isIosFun,
} from "../../utils/commonUtils"; //公共方法
import Countdown from "./countdown.tsx"; //倒计时组件
import VideoPlayer from "./videoPlayer";
import { DateShowType } from "../../type/type.ts";
import { API } from "../../request/api.ts";
import "./home.scss";
import "../../lang/index";
// 导入图片,需要这样引入
import giftImage from "@/assets/image/gift.png";
import medal1 from "@/assets/image/medal1.png";
import medal2 from "@/assets/image/medal2.png";
import medal3 from "@/assets/image/medal3.png";

const Home = () => {
  const globalConfig = useGlobalConfig();
  const { t } = useTranslation(); // 需要单独引入
  // type Language = 'en' | 'zh'; // 定义支持的语言类型
  // const changeLanguage = (lng: Language) => {
  //   i18n.changeLanguage(lng); // 切换语言
  // };
  const [navType, setNavType] = useState<number>(1); //发送|接收
  const [rewardType, setRewardType] = useState<number>(1);

  const [loading, setLoading] = useState<boolean>(false); //避免重复请求
  const DEFAULT_RANKING_DATA: any[] =
    Array.from({ length: 10 }, (_, i) => ({
      ranking: i + 1,
      uid: String(100001 + i),
      avatar: new URL("../../assets/image/default/achieve.png", import.meta.url)
        .href,
      nickname: `User ${i + 1}`,
      point: (10 - i) * 1000,
    }));
  const [rankingData, setRankingData] = useState<any[]>([]); //排行数据
  const [datePopupShow, setdatePopupShow] = useState<boolean>(false); //开始结束弹窗显示
  const [dateData, setdateData] = useState<DateShowType | null>(null); //开始结束弹窗数据
  const [totalSeconds, setTotalSeconds] = useState<number>(0); //倒计时时间
  const [totalData, setTotalData] = useState<Record<string, any>>({
    own: {},
    start: 0,
    end: 0,
    ts: 0,
  }); //总数据
  const [rewardShow, setRewardShow] = useState<boolean>(false); //奖励弹窗
  const [videoVisible, setVideoVisible] = useState<boolean>(false); //视频弹窗

  const [isAnimating, setIsAnimating] = useState(false); //弹窗的防抖
  const [isAnimating2, setIsAnimating2] = useState(false); //第二个弹窗的弹窗防止用户弹窗还没渲染完成点击会自动关闭
  const [listKey] = useState<any[]>([10, 20, 60, 100]); //发送礼物进度条数值
  const [speedKey, setSeepKey] = useState<any>();
  const [giftNum, setGiftNum] = useState<number>(1); // 发送礼物展示
  const [openRewardShow, setOpenRewardShow] = useState<boolean>(false); //查看奖励弹窗
  const [openHtml, setOpenHtml] = useState(<></>);
  const touchStartXRef = useRef<number>(0);
  const touchStartYRef = useRef<number>(0);
  //视频数据
  const [videoData, setVideoData] = useState({
    url: "",
    autoplay: true,
    loop: true,
    muted: true,
  });

  // useEffect(() => {
  //   // 初始化时调用请求
  //   // const giftdatakey = t("giftDataList", { returnObjects: true });
  //   setSeepKey(t('giftDataList'))
  //   setdateData(t('notSarted') as unknown as DateShowType)
  //   dataInfo()
  // }, [navType]);  // 空依赖数组，确保只在首次渲染时调用

  useEffect(() => {
    // 初始化时调用请求
    const giftdatakey = t("giftDataList", { returnObjects: true }) || [];
    console.log("useEffect.........giftdatakey...111111.......", giftdatakey);

    let len = 0;
    let dengFen = 0;
    if (Array.isArray(giftdatakey)) {
      len = giftdatakey.length;
      dengFen = Number((1 / len).toFixed(6)); //每等份
      console.log("giftdatakey.......111111....", len);
      console.log("dengFen.........", dengFen);
      giftdatakey.forEach((item: any) => {
        const [first, last] = item.qujian;
        item.difference = last - first;
        item.equal = (dengFen / (last - first)).toFixed(6); //算每个区间在每个等份的平均值
      });
    } else {
      console.log("giftdatakey is not an array");
    }

    setSeepKey(giftdatakey);

    setdateData(t("notSarted") as unknown as DateShowType);
    dataInfo();
  }, [navType]); // 空依赖数组，确保只在首次渲染时调用
  // 处理数据

  useEffect(() => {
    giftNumInfo();
    // 当 `rankingData` 发生变化时输出信息
    if (rankingData.length > 0) {
      // console.log("Updated ranking data", rankingData);
    }
    // 倒计时

    if (totalData.ts < totalData.start) {
      console.log("未开始");
      setdatePopupShow(true);
    } else if (totalData.ts > totalData.end) {
      // 活动已结束
      console.log("活动已结束");
      setdatePopupShow(true);
      setdateData(t("Ended") as unknown as DateShowType);
    } else {
      console.log("活动已经开始");

      setTotalSeconds(totalData.end - totalData.ts);
    }
  }, [totalData]);

  // 获取数据
  const dataInfo = async () => {
    if (loading) return;
    setLoading(true);
    const data = {
      act_name: globalConfig.act_name,
      uid: globalConfig.uid,
      ranking_type: navType,
    };
    try {
      // 请求并拿到 ApiResponse 类型的响应数据
      const res = await API.getDataApi(data);

      if (res.code === 0) {
        // console.log("Request success:", res.data);
        setRankingData(
          Array.isArray(res.data.ranking) && res.data.ranking.length > 0
            ? res.data.ranking
            : // : DEFAULT_RANKING_DATA
              []
        );
        // setRankingData([1,2,2])
        setTotalData(res.data);

        // setTotalData((prevData) => ({
        //   ...prevData, // 保留原有的属性
        //   own: {
        //     ranking: 1,
        //     send_times: 17
        //   }
        // }));
        // 处理响应数据
      } else {
        console.error("Error code:", res.data);
      }
    } catch (error) {
      console.error("Request failed", error);
    } finally {
      setLoading(false);
    }
  };

  // 按钮切换
  const changeNavType = (type: number) => {
    setNavType(type); // 传入的 type 是 number 类型
  };

  const handleAnimationEnd = () => {
    setIsAnimating(false); // 动画结束后解除状态锁
  };
  const handleMaskClick = () => {
    if (!isAnimating) {
      setRewardShow(false); // 关闭弹窗
    }
  };

  const handleAnimationEnd2 = () => {
    setIsAnimating2(false); // 动画结束后解除状态锁
  };
  const closeImageBtn = () => {
    if (!isAnimating2) {
      setOpenRewardShow(false); // 关闭弹窗
    }
  };

  //样式默认
  const homeClass: string = `home${globalConfig.lang}`;

  // 发送礼物进度
  const speedList = (): JSX.Element | null => {
    // 获取翻译数据并指定类型
    const giftDataList = t("giftDataList", { returnObjects: true });
    // 类型检查：确保 giftDataList 是数组
    if (Array.isArray(giftDataList)) {
      return (
        <>
          {giftDataList.map((item, index) => (
            <div
              className={`speed_li speed_li${index + 1}`}
              key={index}
              onClick={() => setGiftNum(index + 1)}
            >
              <div className={giftNum == index + 1 ? "li_bg" : ""}></div>
              <div
                className={
                  totalData.own.send_times >= item.num2 ? "achieve" : ""
                }
              ></div>
              <img
                src={
                  totalData.own.send_times >= item.num2 ? item.setUrl : item.url
                }
                alt=""
              />
              <span>{item.num}</span>
            </div>
          ))}
        </>
      );
    } else {
      console.warn("giftDataList is not an array!");
      return null;
    }
  };

  //

  type GiftData = {
    list: { url: string; num: string; try: number }[];
  };
  // 左右切换礼物
  const switchBtn = (num: number) => {
    if (num === 1) {
      if (giftNum === 1) {
        return;
      }
      setGiftNum((prevGiftNum) => prevGiftNum - 1);
    } else {
      if (giftNum === 4) {
        return;
      }
      setGiftNum((prevGiftNum) => prevGiftNum + 1);
    }
  };

  // 触摸滑动开始/结束：判断左右滑动并切换奖励档位
  const handleGiftSwipeStart = (e: TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    touchStartXRef.current = t.clientX;
    touchStartYRef.current = t.clientY;
  };
  const handleGiftSwipeEnd = (e: TouchEvent<HTMLDivElement>) => {
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartXRef.current;
    const dy = t.clientY - touchStartYRef.current;
    const threshold = 30; // 最小滑动距离
    // 仅在水平滑动占主导，且超过阈值时执行
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > threshold) {
      if (dx < 0) {
        // 左滑，查看后三个（切换到下一档）
        if (giftNum < 4) switchBtn(2);
      } else {
        // 右滑，查看前三个（切换到上一档）
        if (giftNum > 1) switchBtn(1);
      }
    }
    touchStartXRef.current = 0;
    touchStartYRef.current = 0;
  };
  const setGiftData = (): JSX.Element | null => {
    const seData = t("seData", { returnObjects: true }) as Record<
      string,
      GiftData
    >;
    if (isObject(seData)) {
      return (
        <>
          <div className="set_data_ul" onTouchStart={handleGiftSwipeStart} onTouchEnd={handleGiftSwipeEnd}>
            {/* 左侧按钮 */}
            {giftNum !== 1 && (
              <div className="set_icon_left" onClick={() => switchBtn(1)}></div>
            )}
            {/* 右侧按钮 */}
            {giftNum !== 4 && (
              <div
                className="set_icon_right"
                onClick={() => switchBtn(2)}
              ></div>
            )}
            {seData[giftNum].list.map((item, index: number) => (
              <div
                className={`set_data_li set_data_li${index + 1}`}
                key={index}
              >
                <div
                  className={item.try === 1 ? "try" : ""}
                  onClick={() => tryBtn(item)}
                ></div>
                <img src={item.url} alt="" />
                <div className="li_num">{item.num}</div>
              </div>
            ))}
          </div>
        </>
      );
    } else {
      return null;
    }
  };
  // 排名前三
  const rankingHtml = (num: number): JSX.Element | null => {
    if (Array.isArray(rankingData)) {
      if (num === 1) {
        const topThree = rankingData.slice(0, 3);
        return (
          <>
            {topThree.map((item, index) => (
              <div className={`three_li three_li${index + 1}`} key={index}>
                <div
                  className="three_image"
                  onClick={() => toHomePages(item.uid)}
                >
                  <div className="image_bg"></div>
                  <img src={item.avatar} alt="" />
                </div>
                <div
                  className={`three_name ${
                    isArabic(item.nickname) ? "type-lang2" : "type-lang1"
                  }`}
                >
                  {item.nickname}
                </div>
                <div className="three_num">
                  {/* <span>{t("14", { point: item.point })}</span> */}
                  <div>{t("14", { point: unitConversion(item.point) })}</div>
                  {/* <span className="num_line">×</span>
                  <img src={giftImage} alt="" /> */}
                </div>
              </div>
            ))}
          </>
        );
      } else {
        const otherData = rankingData.slice(3);
        return (
          <>
            {otherData.map((item, index) => (
              <div className="seven_li" key={index}>
                <div className="index">{item.ranking}</div>
                <div
                  className="seven_image"
                  onClick={() => toHomePages(item.uid)}
                >
                  <img src={item.avatar} alt="" />
                </div>
                <div
                  className={`seven_name ${
                    isArabic(item.nickname) ? "type-lang2" : "type-lang1"
                  }`}
                >
                  {item.nickname}
                </div>
                <div className="seven_num">
                  {/* <span>{t("14", { point: item.point })}</span> */}
                  <div>{t("14", { point: unitConversion(item.point) })}</div>
                  {/* <span>{item.times}</span>
                  <span className="num_line">×</span>
                  <img src={giftImage} alt="" /> */}
                </div>
              </div>
            ))}
          </>
        );
      }
    } else {
      return null;
    }
  };
  // 奖励
  const rewardHtml = (): JSX.Element | null => {
    // const rewardData = t("seRewardData", { returnObjects: true });
    const rewardData =
      rewardType === 1
        ? t("seRewardData", { returnObjects: true })
        : t("reRewardData", { returnObjects: true });
    if (Array.isArray(rewardData)) {
      return (
        <>
          {rewardData.map((item: any, index: number) => (
            <div className="popup_reward" key={index}>
              <div className="popup_reward_title">{item.title}</div>
              <div className={`reward_ul ${index === 3 ? "reward_ul3" : ""}`}>
                {index === 3 ? (
                  <div className="reward_special">
                    <div className="reward_li">
                      <img
                        src={item.url}
                        alt=""
                        onClick={() => {
                          openRewardBtn(item, item.title);
                        }}
                      />
                      <span>{item.name}</span>
                    </div>
                    <div className="reward_text">{item.text}</div>
                  </div>
                ) : (
                  item.giftData.map((val: any, i: number) => (
                    <div
                      className={`reward_li ${
                        val.type === 3 ? "reward_li_type4" : ""
                      }`}
                      key={i}
                    >
                      <img
                        src={val.url}
                        alt=""
                        onClick={() => {
                          openRewardBtn(val, item.title);
                        }}
                      />
                      <span
                        className={`${val.type === 5 ? "type5_style" : ""}`}
                      >
                        {val.name}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </>
      );
    } else {
      return null;
    }
  };
  // 播放视频
  const tryBtn = (item: any) => {
    setVideoVisible(true);
    setVideoData((prevState) => ({
      ...prevState,
      url: item.mp4, // 更新 URL
    }));
  };
  // 计算礼物的
  const giftNumInfo = () => {
    const thresholds = listKey;
    const sendTimes = totalData.own.send_times;
    // 如果send_times为0，直接设置为1
    if (sendTimes === 0) {
      setGiftNum(1);
    } else {
      // 否则，找到send_times小于或等于的阈值
      const index = thresholds.findIndex((threshold) => sendTimes <= threshold);
      // 如果没有找到（即send_times大于所有阈值），则设置为4
      // 否则，设置为找到的索引加1
      setGiftNum(index === -1 ? 4 : index + 1);
    }
  };

  const findIndex = (num: number) => {
    if (num < listKey[0]) {
      return 0;
    }
    if (num === listKey[0]) {
      return 0;
    }
    for (let i = 1; i < listKey.length; i++) {
      if (listKey[i] >= num) {
        return i;
      }
    }
    return listKey.length - 1;
  };
  // 文字
  const textInfo = useMemo(() => {
    const thresholds = listKey;
    if (giftNum >= 1 && giftNum <= 4) {
      if (totalData.own.send_times < thresholds[giftNum - 1]) {
        return "11";
      }
    }

    return "7";
  }, [giftNum, totalData.own.send_times]);
  // 进度条
  // const speedWidth = useMemo(() => {
  //   if (totalData.own.send_times <= listKey[0]) return 0
  //   else if (totalData.own.send_times <= listKey[1]) {
  //     const data = (totalData.own.send_times - listKey[0]) / (listKey[1] - listKey[0]) * 100
  //     console.log(data, '-----------1')
  //     return data
  //   } else if (totalData.own.send_times <= listKey[2]) {
  //     const data = (totalData.own.send_times - listKey[1]) / (listKey[2] - listKey[1]) * 100
  //     console.log(data, '-----------2')
  //     return data
  //   } else if (totalData.own.send_times <= listKey[3]) {
  //     const data = (totalData.own.send_times - listKey[2]) / (listKey[3] - listKey[2]) * 100
  //     console.log(data, '-----------3')
  //     return data
  //   }

  // }, [totalData.own.send_times])
  // 进度条：第二种方法
  const speedWidth = useMemo(() => {
    // if (!giftdatakey.length) {
    //   return 0
    // }

    console.log(
      "第二种方法：speedWidth2..........speedKey..........",
      speedKey
    );
    const len = speedKey && speedKey.length; //区间数据的总长度
    const lastIdx = speedKey && speedKey.length - 1; //终点值的下标
    const dengfen = 1 / lastIdx;
    const equalParts = 1 / len; //将进度条分成几个等份
    const startNumberSecond = speedKey && speedKey[0].qujian[1]; //起点区间的第二个数值
    const startNumber = speedKey && speedKey[0].qujian[0]; //起始点
    const lastNumber = speedKey && speedKey[lastIdx].qujian[1]; //终点
    const sendGiftNum = totalData && totalData.own.send_times;
    const findNumberQujianForIndex =
      speedKey &&
      speedKey.findIndex((item: any) => {
        return sendGiftNum > item.qujian[0] && sendGiftNum <= item.qujian[1];
      });
    const findNumberQujianFor =
      speedKey &&
      speedKey.filter((item: any) => {
        return sendGiftNum > item.qujian[0] && sendGiftNum <= item.qujian[1];
      })[0];
    console.log("speedWidth2..........lastIdx......................", lastIdx);
    console.log(
      "speedWidth2..........findNumberQujianFor..........",
      findNumberQujianFor
    );
    console.log(
      "speedWidth2..........findNumberQujianForIndex..........",
      findNumberQujianForIndex
    );
    console.log("speedWidth2..........equalParts...........", equalParts);
    console.log("speedWidth2..........sendGiftNum..........", sendGiftNum);
    console.log("speedWidth2..........startNumber..........", startNumber);
    console.log("speedWidth2..........lastNumber...........", lastNumber);
    console.log(
      "speedWidth2..........startNumberSecond..........",
      startNumberSecond
    );
    let percent = 0;
    const firstParagraphPercent = 0;
    const afterCurrentParagraphPercent = 0;
    const currentParagraphPercent = 0;
    if (sendGiftNum < startNumber || sendGiftNum === startNumberSecond) {
      console.log("speedWidth2..........1111");
      percent = 0;
    } else if (sendGiftNum > lastNumber) {
      console.log("speedWidth2..........222");
      percent = 1;
    } else {
      console.log("speedWidth2..........333333333333", findNumberQujianFor);
      if (!findNumberQujianFor) {
        return;
      }
      const [start, end] = findNumberQujianFor.qujian;
      console.log("speedWidth2....起点...终点....", start, end);
      console.log(findNumberQujianForIndex - 1, lastIdx);

      percent =
        (findNumberQujianForIndex - 1) / lastIdx +
        ((sendGiftNum - start) / findNumberQujianFor.difference) * dengfen;
    }
    console.log(
      "speedWidth2计算的进度条百分比..........percent..........",
      percent
    );
    return percent * 100;
  }, [totalData.own.send_times]);
  // 查看奖励
  const openRewardBtn = (data: any, title: string) => {
    console.log(data);
    setOpenRewardShow(true);
    setIsAnimating2(true);
    setOpenHtml(
      <div className="open_rewards_box">
        {/* <img className='adm-image' src={data.url} alt="" /> */}
        <Image
          className={`adm-image ${data.type === 3 ? "adm-image-type" : ""}`}
          src={data.url}
          width={100}
          height={100}
          fit="contain"
        />
        <h3>{title}</h3>
        <div className="text">{data.dataName}</div>
      </div>
    );
  };
  return (
    <div className={`home ${homeClass}`}>
      <div className="head">
        <div className="rule_tips">
          <div className="tips_text">{t("13")}</div>
          <div
            className="rule_btn"
            onClick={() => {
              setRewardShow(true);
              setIsAnimating(true);
            }}
          >
            {t("1")}
            <span className={`rule_icon ${t("icon1")}`}></span>
          </div>
        </div>
      </div>
      {/* <div className='rule_text'>
        <span>{t('12')}</span>
      </div> */}
      {/* 导航 */}
      <div className="nav">
        <div
          className={`nav_btn ${navType === 1 ? "active_btn" : ""}`}
          onClick={() => changeNavType(1)}
        >
          {t("2")}
        </div>
        <div
          className={`nav_btn ${navType === 2 ? "active_btn" : ""}`}
          onClick={() => changeNavType(2)}
        >
          {t("3")}
        </div>
      </div>
      {/* 礼物内容 */}
      <div className="gift_box">
        <div className="title">{t("4")}</div>
        <div className="gift_rule">{t("5")}</div>
        <div className="gift_num">
          {false ? (
            <div>{t("6")}</div> // 直接翻译 key "6"
          ) : (
            <Trans i18nKey="6" values={{ n: totalData.own.send_times }}>
              <span className="name-style"></span>
            </Trans>
          )}
        </div>
        {/* 进度条 */}
        {/* <div className='speed_bg'></div> */}
        <div className="speed_data">
          <div className="speed">
            <div className="speed_px" style={{ width: speedWidth + "%" }}></div>
            {/* <div className={`speed_px1`}>
              {
                totalData.own.send_times < listKey[1] ? (
                  totalData.own.send_times > listKey[0] && totalData.own.send_times < listKey[1] ? (
                    <div className="speed_px_bg" style={{ width: speedWidth + "%" }}></div>
                  ) : null
                ) : (
                  <div className="speed_px_width"></div>
                )
              }
            </div>
            <div className={`speed_px2 `}>
              {
                totalData.own.send_times < listKey[2] ? (
                  totalData.own.send_times > listKey[1] && totalData.own.send_times < listKey[2] ? (
                    <div className="speed_px_bg" style={{ width: speedWidth + "%" }}></div>
                  ) : null
                ) : (
                  <div className="speed_px_width"></div>
                )
              }
            </div>
            <div className={`speed_px3 `}>
              {
                totalData.own.send_times < listKey[3] ? (
                  totalData.own.send_times > listKey[2] && totalData.own.send_times < listKey[3] ? (
                    <div className="speed_px_bg" style={{ width: speedWidth + "%" }}></div>
                  ) : null
                ) : (
                  <div className="speed_px_width"></div>
                )
              }
            </div> */}
            {speedList()}
          </div>
        </div>
        {/* 档位奖励展示 */}
        <div className="set_tips">{t(textInfo)}</div>
        <div>{setGiftData()}</div>
      </div>

      {/* 排行榜 */}
      {/* <div className="ranking_top"></div> */}
      {/* <div className="ranking_bg"></div> */}
      {/* {rankingData.length > 0 ? <div className="ranking_three_bg"></div> : ""} */}
      <div className="ranking_box">
        <div className="ranking_top"></div>
        <div className="ranking_box_bg">
          <Countdown totalSeconds={totalSeconds} onEnd={() => ""} />
          {rankingData.length > 0 ? (
            <div className="ranking_data_bg">
              <div className="ranking_three" style={{ position: "unset" }}>
                {rankingHtml(1)}
              </div>
              <div className="ranking_seven">
                {rankingHtml(2)}
                {/* <div className="ranking_rule">{t("rankingRule")}</div> */}
              </div>
            </div>
          ) : (
            <div className="no_data">
              <div className="no_data_img"></div>
              <div className="no_data_text">{t("noData")}</div>
              {/* <div className="ranking_rule">{t("rankingRule")}</div> */}
            </div>
          )}
          {/* <div className='ranking_three'>
            {rankingHtml(1)}
          </div>
          <div className='ranking_seven'>
            {rankingHtml(2)}
            <div className='ranking_rule'>{t('rankingRule')}</div>
          </div> */}
        </div>
      </div>
      <div className="ranking_bottom">
        <div className="ranking_rule">{t("rankingRule")}</div>
      </div>
      <div className="copyright">{t("copyright")}</div>
      {/* 个人信息 */}
      <div className="own_info">
        {(() => {
          switch (totalData.own.ranking) {
            case 1:
              return <img className="own_index_img" src={medal1} alt="" />;
            case 2:
              return <img className="own_index_img" src={medal2} alt="" />;
            case 3:
              return <img className="own_index_img" src={medal3} alt="" />;
            case -1:
              return <div className="info_index">{t("numAdd")}</div>;
            default:
              return <div className="info_index">{totalData.own.ranking}</div>;
          }
        })()}
        <div className="info_image">
          <img src={totalData.own.avatar} alt="" />
        </div>
        <div className="info_name">{totalData.own.nickname}</div>
        <div className="info_num">
          {/* <div className={`info_se ${navType === 1 ? "info_acvite" : ""}`}> */}
          <div className={`info_se ${navType === 1 ? "info_acvite" : ""}`}>
            <div>
              {navType === 1
                ? t("14", { point: unitConversion(totalData.own.send_point) })
                : t("14", { point: unitConversion(totalData.own.recv_point) })}
            </div>
            {/* <span>{t("se")}</span>&nbsp;
            <span>{totalData.own.send_times}</span>
            <span className="num_line">×</span>
            <img src={giftImage} alt="" /> */}
          </div>
          {/* <div className={`info_re ${navType === 2 ? "info_acvite" : ""}`}>
            <span>{t("re")}</span>&nbsp;
            <span>{totalData.own.recv_times}</span>
            <span className="num_line">×</span>
            <img src={giftImage} alt="" />
          </div> */}
        </div>
      </div>

      <CenterPopup
        className={`video_box ${homeClass}`}
        visible={videoVisible}
        onMaskClick={() => {
          setVideoVisible(false);
        }}
      >
        <div className="video_style">
          <div
            className="video_close"
            onClick={() => {
              setVideoVisible(false);
            }}
          ></div>
          <VideoPlayer
            videoUrl={videoData.url}
            autoplay={videoData.autoplay}
            loop={videoData.loop}
          />
        </div>
      </CenterPopup>

      {/* 时间弹窗 */}
      <CenterPopup className={`timePopup ${homeClass}`} visible={datePopupShow}>
        <div className="timePoput_box">
          <img className="image" src={dateData?.url} alt="" />
          <div className="title">{dateData?.text}</div>
          <div className="text">{dateData?.timeText}</div>
          <div className="text">{dateData?.time}</div>
          <div
            className="btn"
            onClick={() => {
              setdatePopupShow(false);
            }}
          >
            {dateData?.btnText}
          </div>
        </div>
      </CenterPopup>

      {/* 奖励弹窗 */}
      <Popup
        className={homeClass}
        visible={rewardShow}
        getContainer={() => document.body}
        onMaskClick={handleMaskClick}
        closeOnMaskClick={true}
        afterShow={handleAnimationEnd}
        bodyStyle={{
          borderTopLeftRadius: "8px",
          borderTopRightRadius: "8px",
          minHeight: "80vh",
          overflow: "hidden",
        }}
      >
        <div className="rewards_popup">
          <div className="popup_head">
            <div className="nav">
              <div
                className={`nav_btn ${rewardType === 1 ? "active_btn" : ""}`}
                onClick={() => setRewardType(1)}
              >
                {t("ruleSeText")}
              </div>
              <div
                className={`nav_btn ${rewardType === 2 ? "active_btn" : ""}`}
                onClick={() => setRewardType(2)}
              >
                {t("ruleReText")}
              </div>
            </div>
          </div>
          <div className="popup_box">
            <div className="popup_content">
              <div className="tips">{t("8")}</div>
              <div className="tips">{t("9")}</div>
              <div className="popup_gift_icon">
                <img src={giftImage} alt="" />
                <span>{t("10")}</span>
              </div>
              {/* 奖励 */}
              {rewardHtml()}
            </div>
          </div>
        </div>
      </Popup>
      {/* 预览奖励图片 */}
      <Popup
        className={homeClass}
        visible={openRewardShow}
        getContainer={() => document.body}
        onMaskClick={closeImageBtn}
        closeOnMaskClick={true}
        afterShow={handleAnimationEnd2}
        bodyStyle={
          {
            // borderTopLeftRadius: '8px',
            // borderTopRightRadius: '8px',
            // background: 'rgba(0, 0, 0, 0.55)',
            // minHeight: '160px',
            // overflow: 'hidden',
            // transform: 'translateZ(0)',
            // transition: 'opacity 0.3s ease, transform 0.3s ease',
          }
        }
      >
        <div className="open_rewards" onClick={closeImageBtn}>
          {/* <div className='open_rewards_box'>
            <img className='adm-image' src={giftImage} alt="" />
            <h3>top 1</h3>
            <div className='text'>asdfasdf</div>
          </div> */}
          {openHtml}
        </div>
      </Popup>
      {/* <ImageViewer src={giftImage } alt="示例图片" /> */}
    </div>
  );
};

export default Home;
