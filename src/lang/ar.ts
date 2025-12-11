export default {
  // img: new URL('../assets/image/tr1.png', import.meta.url).href,
  1: `قواعد المكافآت `, //跳转规则页
  2: "مرسلون",
  3: "مستلمون",
  4: `مكافآت لإرسال الهدايا`,
  5: `إذا قمت بإرسال العدد التالي من هدايا النشاط، فستحصل على المكافآت بشكل مباشر، تعال وانضم إلينا!`,
  6: `لقد أرسلت <0> {{n}} </0> هدايا`,
  7: `لقد حصلت على:`,
  8: `سوف نحسب عدد الماسات التي ترسلها/تستلمها خلال النشاط، 1 ماسة = 1 نقطة.`,
  9: `إرسال/استلام أكثر من 10 ملايين ماسة، يمكنك من الحصول على ID فريد مكون من 5 أرقام.`,
  10: `هدية النشاط`,
  11: `سوف تحصل على:`,
  12: `تحتفل قولدن لودو بحفل الذكرى السنوية الثانية لها!,
انضم إلى الحدث الآن لتحصل على مكافآت مذهلة!
يعتمد هذا الحدث على إرسال واستلام هدية الحدث.`,
  13: `عند الوصول إلى الشاطئ، تقود الطاقم متبعين خريطة الكنز نحو كهف مخفي. داخل الكهف، يذهل الضوء الذهبي الأبصار — أكوام من العملات، وخناجر مرصعة بالجواهر، وتيجان متلألئة تحيط بالمكان. فجأة، ينقض تنين ضخم من بين الكنز، حراشفه تتلألأ كالذهب المصهور، ويدفع زفيره الناري الذي يكاد يشعل الكهف بأكمله.
من أجل المجد والأحلام، ترفع سيفك وتقف جنبًا إلى جنب مع رفاقك. وبعد معركة مثيرة تخطف الأنفاس، يسقط التنين أرضًا مهزومًا، وأصبح الكنز في متناول يدك.`,
  14: `النقطة: {{point}}`,
  numAdd: "+10",
  noData: "لا بيانات", //榜单没数局展示
  timeDay: "يوم", //倒计时天数文案
  timeHrs: "ساعة", //倒计时小时
  timeMin: "دقيقة", //倒计时分
  timeSec: "ثانية", //倒计时秒
  se: "أرسلت:",
  re: "استلمت:",
  ruleSeText: "مكافآت المرسلين", //规则发送文案
  ruleReText: "مكافآت المستلمين", //规则接收文案
  icon1: `iconfont icon-left`, //图标
  rankingRule:
    "يتم تحديث الترتيب كل 10 دقائق، و سيتم تحديث النتيجة النهائية للترتيب في خلال 10 دقائق بعد نهاية المسابقة", //排名规则
  copyright: "كل الحقوق محفوظة بواسطة قولدن لودو", //版权
  // 活动开始弹窗跟活动结束
  notSarted: {
    text: "لم يبدأ",
    timeText: "توقيت النشاط",
    time: " GMT+3 ،10/31- 10/23",
    btnText: "حسنا",
    url: new URL("../assets/image/Start-popup-bg.png", import.meta.url).href,
  },
  Ended: {
    text: "النشاط منتهي",
    timeText: "توقيت النشاط",
    time: " GMT+3 ،10/31- 10/23",
    btnText: "حسنا",
    url: new URL("../assets/image/end-popup-bg.png", import.meta.url).href,
  },

  giftDataList: [
    {
      url: new URL("../assets/image/gift-1-bg.png", import.meta.url).href,
      num: "10 هدية",
      num2: 10,
      setUrl: new URL("../assets/image/gift-2-bg.png", import.meta.url).href,
      qujian: [0, 10],
    },
    {
      url: new URL("../assets/image/gift-1-bg.png", import.meta.url).href,
      num: "20 هدية",
      setUrl: new URL("../assets/image/gift-2-bg.png", import.meta.url).href,
      num2: 20,
      qujian: [10, 20],
    },
    {
      url: new URL("../assets/image/gift-1-bg.png", import.meta.url).href,
      num: "60 هدية",
      setUrl: new URL("../assets/image/gift-2-bg.png", import.meta.url).href,
      num2: 60,
      qujian: [20, 60],
    },
    {
      url: new URL("../assets/image/gift-1-bg.png", import.meta.url).href,
      num: "100 هدية",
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
          num: "3 هدية",
          mp4: `https://cdn.goldenld.com/cms/1760680060428.mp4`,
        },
        {
          try: 1,
          url: new URL("../assets/image/se-data-1-2.png", import.meta.url).href,
          num: "7 يوم",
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
          num: "7 هدية",
          mp4: `https://cdn.goldenld.com/cms/1760680060428.mp4`,
        },
        {
          try: 1,
          url: new URL("../assets/image/se-data-2-2.png", import.meta.url).href,
          num: "7 يوم",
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
          num: "6 هدية",
          mp4: `https://cdn.goldenld.com/cms/1760680167745.mp4`,
        },
        {
          try: 1,
          url: new URL("../assets/image/se-data-3-2.png", import.meta.url).href,
          num: "7 يوم",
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
          num: "12 هدية",
          mp4: `https://cdn.goldenld.com/cms/1760680167745.mp4`,
        },
        {
          try: 1,
          url: new URL("../assets/image/se-data-4-2.png", import.meta.url).href,
          num: "7 يوم",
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
      tips: "إرسال أكثر من 1800 هدية للترقية من دوق إلى ملك",
      giftData: [
        {
          type: 1,
          name: " دائم ",
          url: new URL("../assets/image/badge_se_1.png", import.meta.url).href,
          dataName: "شارة النشاط",
        },
        {
          type: 1,
          name: "15 يوم",
          url: new URL("../assets/image/micframe_se_1.png", import.meta.url)
            .href,
          dataName: "إطار المايك",
        },
        {
          type: 3,
          name: "15 يوم",
          url: new URL("../assets/image/bubble_se.png", import.meta.url).href,
          dataName: "الفقاعة",
        },
        // {
        //   type: 4,
        //   name: '15 days',
        //   url: require('../assets/image/headdress5.png'),
        //   dataName: 'King'
        // },
        {
          type: 4,
          name: "15 يوم",
          url: new URL("../assets/image/headdress1.png", import.meta.url).href,
          dataName: "دوق",
        },
        {
          type: 5,
          url: new URL("../assets/image/default/diamond1.png", import.meta.url).href,
          // name: "5% من الماسات المرسلة",
          // dataName: "5% من الماسات المرسلة",
          name: "180000+",
          dataName: "+180000 ماسة",
        },
      ],
    },
    {
      title: "TOP 2",
      tips: `إرسال أكثر من 800 هدية للترقية من وزير إلى دوق `,
      giftData: [
        {
          type: 1,
          name: " دائم ",
          url: new URL("../assets/image/badge_se_2.png", import.meta.url).href,
          dataName: "شارة النشاط",
        },
        {
          type: 1,
          name: "15 يوم",
          url: new URL("../assets/image/micframe_se_2.png", import.meta.url)
            .href,
          dataName: "إطار المايك",
        },
        // {
        //   type: 4,
        //   name: '15 days',
        //   url: require('../assets/image/headdress1.png'),
        //   dataName: 'Duke'
        // },
        {
          type: 4,
          name: "15 يوم",
          // url: require("../assets/image/headdress2.png"),
          url: new URL("../assets/image/headdress2.png", import.meta.url).href,
          dataName: "وزير",
        },
        {
          type: 5,
          url: new URL("../assets/image/default/diamond2.png", import.meta.url).href,
          // name: "4% من الماسات المرسلة",
          // dataName: "4% من الماسات المرسلة",
          name: "120000+",
          dataName: "+120000 ماسة",
        },
      ],
    },
    {
      title: "TOP 3",
      tips: `إرسال أكثر من 800 هدية للترقية من وزير إلى دوق `,
      giftData: [
        {
          type: 1,
          name: " دائم ",
          url: new URL("../assets/image/badge_se_3.png", import.meta.url).href,
          dataName: "شارة النشاط",
        },
        {
          type: 1,
          name: "15 يوم",
          dataName: "إطار المايك",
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
          name: "15 يوم",
          url: new URL("../assets/image/headdress2.png", import.meta.url).href,
          dataName: "وزير",
        },
        {
          type: 5,
          url: new URL("../assets/image/default/diamond3.png", import.meta.url).href,
          // dataName: "3% من الماسات المرسلة",
          // name: "3% من الماسات المرسلة",
          name: "60000+",
          dataName: "+60000 ماسة",
        },
      ],
    },
    {
      title: "مكافأة خاصة ",
      text: `أرسل 40 هدية للفوز بشارة فخرية`,
      name: " دائم ",
      dataName: "شارة النشاط",
      url: new URL("../assets/image/badge_se.png", import.meta.url).href,
    },
  ],
  // 接收奖励数据
  reRewardData: [
    {
      title: "TOP 1",
      tips: `استلام أكثر من 1800 هدية للترقية من دوق إلى ملك`,
      giftData: [
        {
          type: 1,
          name: " دائم ",
          url: new URL("../assets/image/badge_re_1.png", import.meta.url).href,
          dataName: "شارة النشاط",
        },
        {
          type: 1,
          name: "15 يوم",
          url: new URL("../assets/image/micframe_re_1.png", import.meta.url)
            .href,
          dataName: "إطار المايك",
        },
        {
          type: 3,
          name: "15 يوم",
          url: new URL("../assets/image/bubble_re.png", import.meta.url).href,
          dataName: "الفقاعة",
        },
        // {
        //   type: 4,
        //   name: '15 days',
        //   url: require('../assets/image/headdress5.png'),
        //   dataName: 'King'
        // },
        {
          type: 4,
          name: "15 يوم",
          url: new URL("../assets/image/headdress1.png", import.meta.url).href,
          dataName: "دوق",
        },
        {
          type: 5,
          url: new URL("../assets/image/default/diamond1.png", import.meta.url).href,
          name: "+90000 ",
          dataName: "+90000 ماسة",
        },
      ],
    },
    {
      title: "TOP 2",
      tips: `استلام أكثر من 800 هدية للترقية من وزير إلى دوق `,
      giftData: [
        {
          type: 1,
          name: " دائم ",
          url: new URL("../assets/image/badge_re_2.png", import.meta.url).href,
          dataName: "شارة النشاط",
        },
        {
          type: 1,
          name: "15 يوم",
          url: new URL("../assets/image/micframe_re_2.png", import.meta.url)
            .href,
          dataName: "إطار المايك",
        },
        // {
        //   type: 4,
        //   name: '15 days',
        //   url: require('../assets/image/headdress1.png'),
        //   dataName: 'Duke'
        // },
        {
          type: 4,
          name: "15 يوم",
          url: new URL("../assets/image/headdress2.png", import.meta.url).href,
          dataName: "وزير",
        },
        {
          type: 1,
          url: new URL("../assets/image/default/diamond2.png", import.meta.url).href,
          name: "+60000",
          dataName: "+60000 ماسة",
        },
      ],
    },
    {
      title: "TOP 3",
      tips: `استلام أكثر من 800 هدية للترقية من وزير إلى دوق `,
      giftData: [
        {
          type: 1,
          url: new URL("../assets/image/badge_re_3.png", import.meta.url).href,
          name: " دائم ",
          dataName: "شارة النشاط",
        },
        {
          type: 1,
          url: new URL("../assets/image/micframe_re_3.png", import.meta.url)
            .href,
          name: "15 يوم",
          dataName: "إطار المايك",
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
          name: "15 يوم",
          dataName: "وزير",
        },
        {
          type: 1,
          url: new URL("../assets/image/default/diamond3.png", import.meta.url).href,
          name: "+30000",
          dataName: "+30000 ماسة",
        },
      ],
    },
    {
      title: "مكافأة خاصة ",
      text: "استلم 40 هدية للفوز بشارة فخرية",
      type: 1,
      name: " دائم ",
      dataName: "شارة النشاط",
      url: new URL("../assets/image/badge_re.png", import.meta.url).href,
    },
  ],
};
