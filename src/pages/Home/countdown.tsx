import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

interface CountdownProps {
  totalSeconds: number; // 总倒计时秒数
  onEnd?: () => void; // 倒计时结束的回调
}

const Countdown: React.FC<CountdownProps> = ({ totalSeconds, onEnd }) => {

  const [remainingSeconds, setRemainingSeconds] = useState(totalSeconds);
  const { t } = useTranslation(); // 国际化翻译

  useEffect(() => {
    // 当 value prop 改变时，更新倒计时秒数
    setRemainingSeconds(totalSeconds);
  }, [totalSeconds]);
  useEffect(() => {
    if (remainingSeconds <= 0) {
      onEnd?.(); // 调用倒计时结束的回调
      console.log('Countdown ended');
      return;
    }

    const timer = setInterval(() => {
      setRemainingSeconds((prev) => Math.max(prev - 1, 0)); // 确保不会减到负数
    }, 1000);


    return () => clearInterval(timer);
  }, [remainingSeconds, onEnd]);

  // 格式化时间
  const formatTime = (seconds: number) => {
    const days = Math.floor(seconds / (60 * 60 * 24));
    const hours = Math.floor((seconds % (60 * 60 * 24)) / (60 * 60));
    const minutes = Math.floor((seconds % (60 * 60)) / 60);
    const secs = seconds % 60;
    return {
      days: String(days).padStart(2, "0"),
      hours: String(hours).padStart(2, "0"),
      minutes: String(minutes).padStart(2, "0"),
      seconds: String(secs).padStart(2, "0"),
    };
  };

  // if (remainingSeconds <= 0) {
  //   return <div>倒计时结束</div>;
  // }
  const { days, hours, minutes, seconds } = formatTime(remainingSeconds);

  return (
    <div className="time_box">
      <div className="time_data">
        <div className="time_num">
          <span>{days[0]}</span>
          <span>{days[1]}</span>
          <div className="time_text">{t('timeDay')}</div>
        </div>
        <div className="time_line">:</div>
        <div className="time_num">
          <span>{hours[0]}</span>
          <span>{hours[1]}</span>
          <div className="time_text">{t('timeHrs')}</div>
        </div>
        <div className="time_line">:</div>
        <div className="time_num">
          <span>{minutes[0]}</span>
          <span>{minutes[1]}</span>
          <div className="time_text">{t('timeMin')}</div>
        </div>
        <div className="time_line">:</div>
        <div className="time_num">
          <span>{seconds[0]}</span>
          <span>{seconds[1]}</span>
          <div className="time_text">{t('timeSec')}</div>
        </div>
      </div>
    </div>
  );
};

export default Countdown;
