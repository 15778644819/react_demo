export default {
  // img: new URL('../assets/image/tr1.png', import.meta.url).href,
  1: "Rules of reward ",
  2: "Senders",
  3: "Receivers",
  4: `Rewards for Sending Gifts`,
  5: `If you send the following number of the activity gifts, you will get rewards directly, come and join us!`,
  6: `You have sent <0>{{n}}</0> gifts`,
  7: `You got:`,
  8: `We will count your sending/receiving diamonds during the activity, 1 diamond = 1 point.`,
  9: `Sending/Receiving over 10M diamonds you can get a 5 digit unique id`,
  10: `Gift of the activity`,
  11: `You will get:`,
  12: `Golden Ludo is celebrating its 2nd anniversary! Join the event now to win great rewards! This event is based on sending and receiving event gifts.`,
  13: `Upon landing, you lead your crew following the map into a mysterious cave. Inside, golden light dazzles your eyes — piles of coins, jeweled daggers, and crowns glitter all around. Suddenly, a massive dragon bursts forth from the treasure hoard, its scales shimmering like molten metal, and flames roar from its maw, threatening to ignite the entire cave.
   For honor and dreams, you raise your sword, standing shoulder to shoulder with your comrades. After a heart-pounding battle, the dragon crashes to the ground, defeated, and the treasure lies within your grasp.`,
  // 14: `Point: {0}`,
  "14": "Point: {{point}}",
  numAdd: "10+",
  noData: "No data", //没数据文案
  timeDay: "Days", //倒计时天数文案
  timeHrs: "Hrs", //倒计时小时
  timeMin: "Min", //倒计时分
  timeSec: "Sec", //倒计时秒
  se: "Sent:",
  re: "Received:",
  ruleSeText: "Senders Rewards", //规则发送文案
  ruleReText: "Receivers Rewards", //规接收文案
  icon1: `iconfont icon-right`, //图标
  rankingRule:
    "The ranking is updated every 10 minutes, and final ranking will be updated in 10 minutes after competition ends.", //排名规则
  copyright: "ALL RIGHTS RESERVED BY GOLDEN LUDO", //版权
  // 活动开始弹窗跟活动结束
  notSarted: {
    text: "Not started yet",
    timeText: "Activity time",
    time: " 10/23 - 10/31, GMT+3 ",
    btnText: "OK",
    url: new URL("../assets/image/Start-popup-bg.png", import.meta.url).href,
  },
  Ended: {
    text: "The event is over",
    timeText: "Activity time",
    time: " 10/23 - 10/31, GMT+3 ",
    btnText: "OK",
    url: new URL("../assets/image/end-popup-bg.png", import.meta.url).href,
  },

  giftDataList: [
    {
      url: new URL("../assets/image/gift-1-bg.png", import.meta.url).href,
      num: "10 gifts",
      num2: 10,
      setUrl: new URL("../assets/image/gift-2-bg.png", import.meta.url).href,
      qujian: [0, 10],
    },
    {
      url: new URL("../assets/image/gift-1-bg.png", import.meta.url).href,
      num: "20 gifts",
      setUrl: new URL("../assets/image/gift-2-bg.png", import.meta.url).href,
      num2: 20,
      qujian: [10, 20],
    },
    {
      url: new URL("../assets/image/gift-1-bg.png", import.meta.url).href,
      num: "60 gifts",
      setUrl: new URL("../assets/image/gift-2-bg.png", import.meta.url).href,
      num2: 60,
      qujian: [20, 60],
    },
    {
      url: new URL("../assets/image/gift-1-bg.png", import.meta.url).href,
      num: "100 gifts",
      setUrl: new URL("../assets/image/gift-2-bg.png", import.meta.url).href,
      num2: 100,
      qujian: [60, 100],
    },
  ],
  seData: {
    1: {
      list: [
        {
          try: 1,
          url: new URL("../assets/image/se-data-1-1.png", import.meta.url).href,
          num: "3 gifts",
          mp4: `https://cdn.goldenld.com/cms/1760680060428.mp4`,
        },
        {
          try: 1,
          url: new URL("../assets/image/se-data-1-2.png", import.meta.url).href,
          num: "7 days",
          mp4: `https://cdn.goldenld.com/cms/1760680116890.mp4`,
        },
        {
          try: 2,
          url: new URL("../assets/image/se-data-1-3.png", import.meta.url).href,
          num: "+ 1000",
        },
      ],
    },
    2: {
      list: [
        {
          try: 1,
          url: new URL("../assets/image/se-data-1-1.png", import.meta.url).href,
          num: "7 gifts",
          mp4: `https://cdn.goldenld.com/cms/1760680060428.mp4`,
        },
        {
          try: 1,
          url: new URL("../assets/image/se-data-2-2.png", import.meta.url).href,
          num: "7 days",
          mp4: `https://cdn.goldenld.com/cms/1760680142120.mp4`,
        },
        {
          try: 2,
          url: new URL("../assets/image/se-data-1-3.png", import.meta.url).href,
          num: "+ 3000",
        },
      ],
    },
    3: {
      list: [
        {
          try: 1,
          url: new URL("../assets/image/se-data-3-1.png", import.meta.url).href,
          num: "6 gifts",
          mp4: `https://cdn.goldenld.com/cms/1760680167745.mp4`,
        },
        {
          try: 1,
          url: new URL("../assets/image/se-data-3-2.png", import.meta.url).href,
          num: "7 days",
          mp4: `https://cdn.goldenld.com/cms/1760680207840.mp4`,
        },
        {
          try: 2,
          url: new URL("../assets/image/se-data-1-3.png", import.meta.url).href,
          num: "+ 12000",
        },
      ],
    },
    4: {
      list: [
        {
          try: 1,
          url: new URL("../assets/image/se-data-3-1.png", import.meta.url).href,
          num: "12 gifts",
          mp4: `https://cdn.goldenld.com/cms/1760680167745.mp4`,
        },
        {
          try: 1,
          url: new URL("../assets/image/se-data-4-2.png", import.meta.url).href,
          num: "7 days",
          mp4: `https://cdn.goldenld.com/cms/1760680189662.mp4`,
        },
        {
          try: 2,
          url: new URL("../assets/image/se-data-1-3.png", import.meta.url).href,
          num: "+ 25000",
        },
      ],
    },
  },
  // 发送奖励数据
  seRewardData: [
    {
      title: "TOP 1",
      tips: "Sending more than 1800 gifts to upgrade Duke to King",
      giftData: [
        {
          type: 1,
          name: "Permanent",
          url: new URL("../assets/image/badge_se_1.png", import.meta.url).href,
          dataName: "Activity Badge",
        },
        {
          type: 1,
          name: "15 days",
          url: new URL("../assets/image/micframe_se_1.png", import.meta.url)
            .href,
          dataName: "Mic Frame",
        },
        {
          type: 3,
          name: "15 days",
          url: new URL("../assets/image/bubble_se.png", import.meta.url).href,
          dataName: "Bubble",
        },
        // {
        //   type: 4,
        //   name: '15 days',
        //   url: require('../assets/image/headdress5.png'),
        //   dataName: 'King'
        // },
        {
          type: 4,
          name: "15 days",
          url: new URL("../assets/image/headdress1.png", import.meta.url).href,
          dataName: "Duke",
        },
        {
          type: 5,
          url: new URL("../assets/image/default/diamond1.png", import.meta.url).href,
          // name: "5% of your sending diamonds",
          // dataName: "5% of your sending diamonds",
          name: "+180000",
          dataName: "+180000 diamonds",
        },
      ],
    },
    {
      title: "TOP 2",
      tips: "Sending more than 800 gifts to upgrade Marquis to Duke",
      giftData: [
        {
          type: 1,
          name: "Permanent",
          url: new URL("../assets/image/badge_se_2.png", import.meta.url).href,
          dataName: "Activity Badge",
        },
        {
          type: 1,
          name: "15 days",
          url: new URL("../assets/image/micframe_se_2.png", import.meta.url)
            .href,
          dataName: "Mic Frame",
        },
        // {
        //   type: 4,
        //   name: '15 days',
        //   url: require('../assets/image/headdress1.png'),
        //   dataName: 'Duke'
        // },
        {
          type: 4,
          name: "15 days",
          // url: require("../assets/image/headdress2.png"),
          url: new URL("../assets/image/headdress2.png", import.meta.url).href,
          dataName: "Marquis",
        },
        {
          type: 5,
          url: new URL("../assets/image/default/diamond2.png", import.meta.url).href,
          name: "+120000",
          dataName: "+120000 diamonds",
          // name: "4% of your sending diamonds",
          // dataName: "4% of your sending diamonds",
        },
      ],
    },
    {
      title: "TOP 3",
      tips: "Sending more than 800 gifts to upgrade Marquis to Duke",
      giftData: [
        {
          type: 1,
          name: "Permanent",
          url: new URL("../assets/image/badge_se_3.png", import.meta.url).href,
          dataName: "Activity Badge",
        },
        {
          type: 1,
          name: "15 days",
          dataName: "Mic Frame",
          url: new URL("../assets/image/micframe_se_3.png", import.meta.url)
            .href,
        },
        // {
        //   type: 4,
        //   name: '15 days',
        //   url: require('../assets/image/headdress1.png'),
        //   dataName: 'Duke'
        // },
        {
          type: 4,
          name: "15 days",
          url: new URL("../assets/image/headdress2.png", import.meta.url).href,
          dataName: "Marquis",
        },
        {
          type: 5,
          url: new URL("../assets/image/default/diamond3.png", import.meta.url).href,
          // name: "3% of your sending diamonds",
          // dataName: "3% of your sending diamonds",
          name: "+60000",
          dataName: "+60000 diamonds",
        },
      ],
    },
    {
      title: "Special Reward",
      text: "Send 40 gifts to win the commemorative badge",
      name: "Permanent",
      dataName: "Activity Badge",
      url: new URL("../assets/image/badge_se.png", import.meta.url).href,
    },
  ],
  // 接收奖励数据
  reRewardData: [
    {
      title: "TOP 1",
      tips: "Receiving more than 1800 gifts to upgrade Duke to King",
      giftData: [
        {
          type: 1,
          name: "Permanent",
          url: new URL("../assets/image/badge_re_1.png", import.meta.url).href,
          dataName: "Activity Badge",
        },
        {
          type: 1,
          name: "15 days",
          url: new URL("../assets/image/micframe_re_1.png", import.meta.url)
            .href,
          dataName: "Mic Frame",
        },
        {
          type: 3,
          name: "15 days",
          url: new URL("../assets/image/bubble_re.png", import.meta.url).href,
          dataName: "Bubble",
        },
        // {
        //   type: 4,
        //   name: '15 days',
        //   url: require('../assets/image/headdress5.png'),
        //   dataName: 'King'
        // },
        {
          type: 4,
          name: "15 days",
          url: new URL("../assets/image/headdress1.png", import.meta.url).href,
          dataName: "Duke",
        },
        {
          type: 5,
          url: new URL("../assets/image/default/diamond1.png", import.meta.url).href,
          name: "+90000 ",
          dataName: "+90000  diamonds",
        },
      ],
    },
    {
      title: "TOP 2",
      tips: "Receiving more than 800 gifts to upgrade Marquis to Duke",
      giftData: [
        {
          type: 1,
          name: "Permanent",
          url: new URL("../assets/image/badge_re_2.png", import.meta.url).href,
          dataName: "Activity Badge",
        },
        {
          type: 1,
          name: "15 days",
          url: new URL("../assets/image/micframe_re_2.png", import.meta.url)
            .href,
          dataName: "Mic Frame",
        },
        // {
        //   type: 4,
        //   name: '15 days',
        //   url: require('../assets/image/headdress1.png'),
        //   dataName: 'Duke'
        // },
        {
          type: 4,
          name: "15 days",
          url: new URL("../assets/image/headdress2.png", import.meta.url).href,

          dataName: "Marquis",
        },
        {
          type: 1,
          url: new URL("../assets/image/default/diamond2.png", import.meta.url).href,
          name: "+60000",
          dataName: "+60000 diamonds",
        },
      ],
    },
    {
      title: "TOP 3",
      tips: "Receiving more than 800 gifts to upgrade Marquis to Duke",
      giftData: [
        {
          type: 1,
          url: new URL("../assets/image/badge_re_3.png", import.meta.url).href,
          name: "Permanent",
          dataName: "Activity Badge",
        },
        {
          type: 1,
          url: new URL("../assets/image/micframe_re_3.png", import.meta.url)
            .href,
          name: "15 days",
          dataName: "Mic Frame",
        },
        // {
        //   type: 4,
        //   name: '15 days',
        //   url: require('../assets/image/headdress1.png'),
        //   dataName: 'Duke'
        // },
        {
          type: 4,
          url: new URL("../assets/image/headdress2.png", import.meta.url).href,
          name: "15 days",
          dataName: "Marquis",
        },
        {
          type: 1,
          url: new URL("../assets/image/default/diamond3.png", import.meta.url).href,
          name: "+30000",
          dataName: "+30000 diamonds",
        },
      ],
    },
    {
      title: "Special Reward",
      text: "Receive 40 gifts to win the commemorative badge",
      type: 1,
      name: "Permanent",
      dataName: "Activity Badge",
      url: new URL("../assets/image/badge_re.png", import.meta.url).href,
    },
  ],
};
