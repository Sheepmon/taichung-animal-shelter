/* =========================================================
   臺中市動物之家 — 方案一：活潑親切（真實資料 + 原型示意資料）
   官方資訊來源：https://www.animal.taichung.gov.tw/1521448/1521481
   ========================================================= */

window.V2_DATA = {
  // Hero 輪播橫幅（支援左右 ‹ › 箭頭切換）
  heroSlides: [
    {
      id: "hero-home",
      title: "給牠一個家",
      ribbon: "認養，給牠第二次的幸福",
      ctaDesktop: "查看待領養犬貓 ›",
      ctaMobile: "立即認養 ›",
      action: "scroll",
      target: "#adoption-section",
      theme: "default"
    },
    {
      id: "hero-van",
      title: "GO幸福送養專車",
      ribbon: "中大型犬優先免費送愛到家",
      ctaDesktop: "了解專車服務 ›",
      ctaMobile: "查看服務 ›",
      action: "modal",
      target: "go-happy",
      theme: "van"
    },
    {
      id: "hero-together",
      title: "益起認養吧計畫",
      ribbon: "逾 60 家友善商家成為認養站",
      ctaDesktop: "查看合作資訊 ›",
      ctaMobile: "了解更多 ›",
      action: "modal",
      target: "adopt-together",
      theme: "together"
    }
  ],

  // 跑馬燈公告橫幅資料（點擊可查看完整公告）
  marqueeItems: [
    {
      id: "ann-hours",
      tag: "公告",
      text: "園區開放時間：每週一、二、四、六 13:30–16:00（最後入園 15:30）｜週三、五、日休園消毒",
      date: "2026-12-20",
      body: [
        "臺中市動物之家（南屯園區、后里園區）開放參觀時間為每週一、二、四、六 13:30–16:00（最後入園時間 15:30）；週三、五、日休園消毒。",
        "各項業務辦理時間（兩園區相同）：犬貓認養週一至週六 13:30–16:00；犬貓領回與拾獲每日 10:00–12:00、13:30–16:00；市民不擬續養週一、二、四、六 13:30–16:00。",
        "國定假日是否開放請依官網最新公告或事前電洽園區確認。"
      ],
      url: "https://www.animal.taichung.gov.tw/1521448/1521481/2483316/2483328/post"
    },
    {
      id: "ann-adoption",
      tag: "認養",
      text: "免費認養犬貓皆已完成絕育、晶片寵物登記及狂犬病疫苗注射，歡迎年滿 18 歲市民攜帶身分證親臨園區辦理",
      date: "2026-12-18",
      body: [
        "欲認養之市民須年滿 18 歲，攜帶身分證正本及牽繩或硬式運輸籠親臨南屯或后里園區現場辦理（恕不受理預約）。",
        "若兩人以上欲認養同一隻犬貓，將採公開抽籤方式辦理；認養中大型犬如無合適載運車輛，可填單申請「GO幸福送養專車」送愛到家服務。"
      ],
      url: "https://www.animal.taichung.gov.tw/1521489/Lpsimplelist"
    },
    {
      id: "ann-rescue",
      tag: "通報",
      text: "發現受傷或受困動物請撥打急難救助專線 04-23850949｜捕犬通報專線 04-23814978（非上班時間請撥 1999）",
      date: "2026-12-12",
      body: [
        "動物急難救助通報專線：04-23850949，請清楚回報地點、地標及動物狀況。",
        "流浪犬精準捕捉通報專線：04-23814978（星期一至星期六 08:00–17:00，須具名通報並配合現場確認）；非上班時間請撥打臺中市民一碼通 1999。"
      ],
      url: "https://www.animal.taichung.gov.tw/1521508/Nodelist"
    }
  ],

  // 導覽選單（桌面下拉選單 + 手機漢堡手風琴選單共用）
  navItems: [
    { id: "home", label: "首頁", action: "scroll", target: "#top" },
    {
      id: "adoption",
      label: "動物認養",
      children: [
        { label: "待認養犬貓總覽", action: "scroll", target: "#adoption-section" },
        { label: "認領養前注意事項與流程", action: "modal", key: "service-adopt" },
        { label: "GO幸福送養專車服務", action: "modal", key: "go-happy" },
        { label: "「益起認養吧」計畫", action: "modal", key: "adopt-together" },
        { label: "市民不擬續養與送養佈告欄", action: "modal", key: "surrender" }
      ]
    },
    { id: "lost-found", label: "走失協尋", action: "scroll", target: "#lost-section" },
    { id: "process", label: "認養流程", action: "scroll", target: "#process-section" },
    { id: "news", label: "最新消息", action: "scroll", target: "#news-section" },
    {
      id: "about",
      label: "關於我們",
      children: [
        { label: "園區毛孩寫真", action: "scroll", target: "#gallery-section" },
        { label: "志工專區", action: "modal", key: "volunteer" },
        { label: "雙園區介紹與交通", action: "modal", key: "service-visit" },
        { label: "拾獲動物與收容公告", action: "modal", key: "service-lost" },
        { label: "寵物遺體火化與植存", action: "modal", key: "service-remains" },
        { label: "管理策略及動物福利指標", action: "modal", key: "welfare" }
      ]
    }
  ],

  // 民眾服務（桌機與手機皆呈現四顆圓形入口）
  services: [
    {
      id: "service-adopt",
      label: "領養與送養",
      theme: "peach",
      icon: "house-paw"
    },
    {
      id: "service-lost",
      label: "寵物走失與拾獲",
      theme: "yellow",
      icon: "search-paw"
    },
    {
      id: "service-visit",
      label: "園區參觀與導覽",
      theme: "green",
      icon: "map-park"
    },
    {
      id: "service-remains",
      label: "寵物遺體處理",
      theme: "coral",
      icon: "heart-hands"
    }
  ],

  // 待認養動物示意資料（狗狗｜貓咪｜其他）
  pets: {
    dog: [
      {
        id: "dog-1",
        name: "小橘",
        age: "3 歲",
        sex: "公（已結紮）",
        sexShort: "♂",
        size: "中型犬",
        status: "開放認養",
        park: "南屯園區",
        border: "orange",
        img: "./assets/dog-xiaoju.jpg",
        code: "示意編號 NT-D102",
        desc: "親人愛笑的黃金米克斯，喜歡散步與互動，已施打狂犬病疫苗並完成晶片登記與絕育。"
      },
      {
        id: "dog-2",
        name: "黑豆",
        age: "4 歲",
        sex: "母（已結紮）",
        sexShort: "♀",
        size: "中型犬",
        status: "開放認養",
        park: "后里園區",
        border: "green",
        img: "./assets/dog-heidou.jpg",
        code: "示意編號 HL-D087",
        desc: "毛色烏亮、個性溫馴穩定，對人友善且學習力佳，適合陪伴家庭日常散步。"
      },
      {
        id: "dog-3",
        name: "阿可",
        age: "5 歲",
        sex: "公（已結紮）",
        sexShort: "♂",
        size: "中型犬",
        status: "療養中",
        park: "南屯園區",
        border: "yellow",
        img: "./assets/dog-ake.jpg",
        code: "示意編號 NT-D119",
        desc: "活潑開朗的小可愛，目前由獸醫師照護休養中，歡迎關注後續開放認養公告。"
      },
      {
        id: "dog-4",
        name: "豆漿",
        age: "2 歲",
        sex: "母（已結紮）",
        sexShort: "♀",
        size: "中型犬",
        status: "開放認養",
        park: "益起認養吧合作站",
        border: "orange",
        img: "./assets/dog-doujiang.jpg",
        code: "示意編號 PT-D041",
        desc: "奶油色溫柔女孩，喜歡安靜趴在陽光下，對小朋友與其他溫和狗狗都很友善。"
      }
    ],
    cat: [
      {
        id: "cat-1",
        name: "米米",
        age: "1 歲",
        sex: "母（已結紮）",
        sexShort: "♀",
        size: "成貓",
        status: "開放認養",
        park: "南屯園區",
        border: "yellow",
        img: "./assets/cat-mimi.jpg",
        code: "示意編號 NT-C214",
        desc: "好奇心滿滿的銀虎斑貓咪，喜歡逗貓棒與窗邊看風景，已完成絕育與疫苗。"
      },
      {
        id: "cat-2",
        name: "南瓜",
        age: "2 歲",
        sex: "母（已結紮）",
        sexShort: "♀",
        size: "成貓",
        status: "開放認養",
        park: "后里園區",
        border: "orange",
        img: "./assets/cat-nangua.jpg",
        code: "示意編號 HL-C158",
        desc: "橘白花色的撒嬌小天使，親人會主動蹭手，適合作為室內陪伴貓咪。"
      },
      {
        id: "cat-3",
        name: "奶油",
        age: "3 歲",
        sex: "公（已結紮）",
        sexShort: "♂",
        size: "成貓",
        status: "開放認養",
        park: "南屯園區",
        border: "green",
        img: "./assets/cat-naiyou.jpg",
        code: "示意編號 NT-C231",
        desc: "毛茸茸的奶油色大男孩，性格淡定親人，喜歡被輕拍下巴。"
      },
      {
        id: "cat-4",
        name: "芝麻",
        age: "1 歲",
        sex: "母（已結紮）",
        sexShort: "♀",
        size: "成貓",
        status: "療養中",
        park: "中途動物醫院",
        border: "orange",
        img: "./assets/cat-zhima.jpg",
        code: "示意編號 HP-C093",
        desc: "溫柔的三花小女生，目前於合作中途醫院休養中，復原後將開放認養。"
      }
    ],
    other: []
  },

  // 走失協尋專區（與認養區塊同規格 — 示意資料）
  lostPets: {
    dog: [
      {
        id: "lost-d1",
        name: "旺來",
        area: "南屯區・文心森林公園",
        date: "2026-12-21",
        feature: "黃色米克斯・配戴藍色項圈",
        status: "協尋中",
        border: "orange",
        img: "./assets/dog-xiaoju.jpg",
        code: "示意協尋 L-D018",
        phone: "04-23850949",
        desc: "於南屯區文心森林公園附近走失，個性親人怕鞭炮聲。如有發現請聯繫南屯園區協助掃描晶片。"
      },
      {
        id: "lost-d2",
        name: "墨墨",
        area: "西屯區・逢甲公園",
        date: "2026-12-19",
        feature: "全黑中型犬・胸前小白毛",
        status: "協尋中",
        border: "yellow",
        img: "./assets/dog-heidou.jpg",
        code: "示意協尋 L-D015",
        phone: "04-23850949",
        desc: "已植入晶片，晚間散步時受驚嚇掙脫牽繩，若發現請協助安撫並致電通報。"
      },
      {
        id: "lost-d3",
        name: "小花",
        area: "后里區・泰安鐵道周邊",
        date: "2026-12-17",
        feature: "白底棕斑・垂耳溫馴",
        status: "已拾獲待認領",
        border: "green",
        img: "./assets/dog-ake.jpg",
        code: "示意收容 HL-F042",
        phone: "04-25588024",
        desc: "熱心市民於后里區拾獲送交園區暫置照護中，請飼主攜帶身分證正本至后里園區確認認領。"
      },
      {
        id: "lost-d4",
        name: "奶茶",
        area: "北屯區・中央公園",
        date: "2026-12-14",
        feature: "奶油色中小型犬・捲尾",
        status: "協尋中",
        border: "orange",
        img: "./assets/dog-doujiang.jpg",
        code: "示意協尋 L-D009",
        phone: "04-23850949",
        desc: "非常溫柔親人，聽到自己名字會有反應。發現者請洽臺中市動物之家或撥打 1999。"
      }
    ],
    cat: [
      {
        id: "lost-c1",
        name: "橘子醬",
        area: "西區・市民廣場附近",
        date: "2026-12-22",
        feature: "橘白虎斑・右耳小缺角",
        status: "協尋中",
        border: "orange",
        img: "./assets/cat-nangua.jpg",
        code: "示意協尋 L-C024",
        phone: "04-23850949",
        desc: "室內貓外出就醫途中受驚跑走，習慣躲藏於車輛底部或矮樹叢，發現請輕聲呼喚並聯繫。"
      },
      {
        id: "lost-c2",
        name: "球球",
        area: "南區・興大園道",
        date: "2026-12-18",
        feature: "銀虎斑・綠眼小臉",
        status: "已拾獲待認領",
        border: "green",
        img: "./assets/cat-mimi.jpg",
        code: "示意收容 NT-F089",
        phone: "04-23850949",
        desc: "目前於南屯園區照護中，請原飼主攜帶身分證件及相關照片或晶片證明辦理領回。"
      },
      {
        id: "lost-c3",
        name: "泡芙",
        area: "太平區・坪林森林公園",
        date: "2026-12-15",
        feature: "奶油色長毛・個性害羞",
        status: "協尋中",
        border: "yellow",
        img: "./assets/cat-naiyou.jpg",
        code: "示意協尋 L-C017",
        phone: "04-23850949",
        desc: "膽小怕生，建議勿大聲追逐，可先拍照記錄地點與時間並聯繫飼主或動物之家。"
      },
      {
        id: "lost-c4",
        name: "湯圓",
        area: "大里區・纖維工藝館旁",
        date: "2026-12-12",
        feature: "三花母貓・粉紅鼻頭",
        status: "協尋中",
        border: "orange",
        img: "./assets/cat-zhima.jpg",
        code: "示意協尋 L-C011",
        phone: "04-23850949",
        desc: "已絕育並植入晶片，如有人目擊或協助安置，請立即聯繫園區。"
      }
    ],
    other: []
  },

  // 照片跑馬燈展示（園區毛孩寫真）
  photoGallery: [
    { img: "./assets/news-shelter.jpg", caption: "陽光下的園區草地日常" },
    { img: "./assets/dog-xiaoju.jpg", caption: "小橘 · 喜歡微笑的陽光女孩" },
    { img: "./assets/cat-nangua.jpg", caption: "南瓜 · 午後暖陽小憩" },
    { img: "./assets/dog-heidou.jpg", caption: "黑豆 · 快樂奔跑時光" },
    { img: "./assets/cat-naiyou.jpg", caption: "奶油 · 溫柔陪伴日常" },
    { img: "./assets/dog-ake.jpg", caption: "阿可 · 期待遇見新家人" },
    { img: "./assets/cat-zhima.jpg", caption: "芝麻 · 好奇探頭看世界" },
    { img: "./assets/dog-doujiang.jpg", caption: "豆漿 · 草原上的溫柔笑容" }
  ],

  // 熱門搜尋關鍵字
  searchSuggestions: ["認養", "急難救助", "南屯", "后里", "火化", "誘捕籠", "60日", "走失", "小橘"],

  // 最新消息示意卡片（結合真實開放時間資訊）
  news: [
    {
      id: "news-1",
      tag: "動物之家公告",
      tagStyle: "green",
      date: "2026-12-20",
      title: "【公告】園區服務時間說明",
      summary: "南屯與后里園區每週一、二、四、六 13:30–16:00 開放參觀（最後入園 15:30），週三、五、日休園消毒。",
      img: "./assets/news-shelter.jpg",
      body: [
        "南屯園區（南屯區中台路 601 號，04-23850949）與后里園區（后里區堤防路 370 號，04-25588024）各項業務時間一致：",
        "• 園區開放參觀：每週一、二、四、六 13:30–16:00（最後入園 15:30）",
        "• 犬貓認養：每週一至週六 13:30–16:00",
        "• 犬貓領回與拾獲：每日 10:00–12:00、13:30–16:00",
        "• 不擬續養受理：每週一、二、四、六 13:30–16:00"
      ],
      url: "https://www.animal.taichung.gov.tw/1521448/1521481/2483316/2483328/post"
    },
    {
      id: "news-2",
      tag: "活動資訊",
      tagStyle: "orange",
      date: "2026-12-15",
      title: "【活動】認養推廣活動開跑",
      summary: "誠摯邀請市民週末前往合作友善認養站與園區與毛孩互動，一起給牠一個溫暖的家！",
      img: "./assets/news-event.jpg",
      body: [
        "臺中市動物保護防疫處攜手逾 60 家友善商家推動「益起認養吧」計畫，讓待認養犬貓走進社區，增加遇見家人的機會。",
        "活動與合作據點包含東森寵物雲、魚中魚、奧斯卡、寵物公園、浪浪別哭等臺中門市，歡迎親洽了解。"
      ],
      url: "https://www.animal.taichung.gov.tw/1521448/1521481/1521486/1935467/1935473/post"
    },
    {
      id: "news-3",
      tag: "志工招募",
      tagStyle: "yellow",
      date: "2026-12-10",
      title: "【招募】動物之家志工熱烈募集中",
      summary: "歡迎熱愛動物、樂於服務的您加入志工行列，協助毛孩陪伴、環境整理與生命教育推廣。",
      img: "./assets/news-volunteer.jpg",
      body: [
        "動物之家持續歡迎年滿 18 歲、關心流浪動物福利的熱血市民加入志工服務團隊。",
        "服務項目包含犬貓社會化互動、環境維護協助、認養推廣與團體導覽支援。詳細招募時程請至臺中市動物保護防疫處官網查詢或電洽南屯／后里園區。"
      ],
      url: "https://www.animal.taichung.gov.tw/1521448/1521481"
    },
    {
      id: "news-4",
      tag: "通報須知",
      tagStyle: "green",
      date: "2026-12-06",
      title: "【宣導】流浪犬精準捕捉通報須知",
      summary: "依人道捕犬 SOP 採具名舉報制（不受理匿名），上班時間請撥 04-23814978、非上班時間撥 1999。",
      img: "./assets/dog-xiaoju.jpg",
      body: [
        "優先捕捉兇猛具攻擊性、病重犬隻及未絕育母犬，並針對群聚熱點進行處理。",
        "通報人須提供真實姓名並配合現場協助指認問題犬隻；另設籍臺中市且無違反動保法紀錄之市民可免費借用誘捕籠 1 具（借期 1 週）。"
      ],
      url: "https://www.animal.taichung.gov.tw/1521503/Nodelist"
    },
    {
      id: "news-5",
      tag: "法規提醒",
      tagStyle: "orange",
      date: "2026-12-01",
      title: "【提醒】不擬續養須完成 60 日媒合",
      summary: "僅受理設籍臺中市市民且登記滿 60 日，並須先於「寵物送領養佈告欄」刊登媒合公告滿 60 日。",
      img: "./assets/cat-zhima.jpg",
      body: [
        "送交前須自費完成寵物登記、絕育及狂犬病疫苗注射，並攜帶身分證正本及影本至園區辦理（規費 6,000 元）。",
        "依《動物保護法》第 33-1 條規定，完成不擬續養手續後將列入禁止飼養名單，請飼主審慎評估。"
      ],
      url: "https://www.animal.taichung.gov.tw/1521495/Nodelist"
    }
  ],

  // 彈窗詳細內容庫（所有電話、地址、規定皆來自實地查證之官網資料）
  modals: {
    emergency: {
      badge: "緊急通報",
      badgeStyle: "orange",
      title: "動物急難救助通報",
      lead: "若發現受傷或受困之犬貓及經濟家畜禽類，請即刻撥打通報專線，並清楚回報地點、地標與動物狀況。",
      cards: [
        { title: "急難救助通報中心", text: "受理受傷或受困動物救援評估與派案。", phone: "04-23850949", accent: "orange" },
        { title: "委辦急難救助動物醫院", text: "臺中市共 13 家合約醫院（含全國動物醫院 24 小時營業、永昌動物醫院夜間急診等），可依區域查詢。", accent: "green" }
      ],
      bullets: [
        "通報時請提供：發現地點與明顯地標、動物種類與數量、受傷或受困情況。",
        "非犬貓及經濟家畜禽類之野生動物，請另洽臺中市政府農業局林務自然保育科。"
      ],
      url: "https://www.animal.taichung.gov.tw/1521508/Nodelist"
    },
    "dog-report": {
      badge: "精準捕捉 SOP",
      badgeStyle: "green",
      title: "遊蕩犬（捕犬）通報",
      lead: "依臺中市「流浪犬精準捕捉標準作業程序（SOP）」採具名舉報制（不受理匿名），優先處理具攻擊性、病重犬隻及未絕育母犬。",
      cards: [
        { title: "上班時段通報專線", text: "星期一至星期六 08:00–17:00（動物之家南屯園區受理）", phone: "04-23814978", accent: "green" },
        { title: "非上班時段通報", text: "夜間或星期日請撥臺中市民一碼通", phone: "1999", accent: "yellow" }
      ],
      bullets: [
        "通報人須提供真實姓名與聯絡方式，並配合到現場指認問題犬隻。",
        "管制人員識別：藍色上衣、兩袖繡有臂章；白底小型貨車印有黑色「台中市動物保護防疫處」字樣。",
        "誘捕籠免費借用：限設籍臺中市市民（每人 1 具、借期 1 週，得展延 1 次），用於救援危難或絕育。"
      ],
      url: "https://www.animal.taichung.gov.tw/1521503/Nodelist"
    },
    "service-adopt": {
      badge: "民眾服務",
      badgeStyle: "orange",
      title: "領養與送養服務",
      lead: "包含犬貓免費認領養須知、GO幸福送養專車及市民不擬續養前置程序，陪伴您為毛孩做負責任的決定。",
      cards: [
        { title: "犬貓認領養時間", text: "每週一至週六 13:30–16:00（最後入園 15:30），年滿 18 歲攜帶身分證及牽繩／硬式貓籠現場辦理。", phone: "04-23850949", accent: "orange" },
        { title: "市民不擬續養規定", text: "僅限設籍臺中市且登記滿 60 日；須先刊登媒合公告滿 60 日，並完成絕育・晶片・疫苗。規費 6,000 元。", accent: "yellow" }
      ],
      bullets: [
        "免費認養犬貓皆已完成絕育、晶片寵物登記及狂犬病疫苗注射；兩人以上欲領養同一隻時採公開抽籤。",
        "完成不擬續養送交手續後，依《動物保護法》第 33-1 條列入禁止飼養名單，無法再合法飼養寵物。"
      ],
      url: "https://www.animal.taichung.gov.tw/1521486/Nodelist"
    },
    "service-lost": {
      badge: "民眾服務",
      badgeStyle: "yellow",
      title: "寵物走失與拾獲",
      lead: "家中毛孩走失請立即前往官網「收容動物公告」查詢；若於臺中市轄區拾獲走失犬貓，請親送園區掃描晶片協助團圓。",
      cards: [
        { title: "犬貓領回與拾獲時間", text: "兩園區每日 10:00–12:00、13:30–16:00（請攜帶身分證或駕照正本及影本）。", phone: "04-23850949", accent: "yellow" },
        { title: "后里園區領回洽詢", text: "臺中市后里區堤防路 370 號", phone: "04-25588024", accent: "green" }
      ],
      bullets: [
        "僅受理臺中市轄區內拾獲之犬貓（非本市轄區請送至當地縣市收容所）。",
        "現場流程：攜動物及證件 → 全身晶片掃描聯絡飼主 → 填具切結／聲明書 → 收容。"
      ],
      url: "https://www.animal.taichung.gov.tw/1521448/1521481/1521502/1819992/post"
    },
    "service-visit": {
      badge: "民眾服務",
      badgeStyle: "green",
      title: "園區參觀與預約導覽",
      lead: "臺中市動物之家設有南屯與后里雙園區，提供免費停車、公開參觀及分齡團體生命教育導覽解說服務。",
      cards: [
        { title: "南屯園區", text: "臺中市南屯區中台路 601 號｜公車 30、99、323、355｜傳真 04-23851024", phone: "04-23850949", accent: "green" },
        { title: "后里園區", text: "臺中市后里區堤防路 370 號｜公車 155/811/92/213/215/888 及 YouBike 2.0｜傳真 04-25581480", phone: "04-25588024", accent: "yellow" }
      ],
      bullets: [
        "一般參觀：每週一、二、四、六 13:30–16:00（最後入園 15:30），週三、五、日休園消毒。",
        "團體導覽：每週三、五上／下午各 1 場（約 30–45 分鐘，5–20 人為原則），須於兩週前先電洽確認並傳真／郵寄申請表。"
      ],
      url: "https://www.animal.taichung.gov.tw/1521448/1521481/1521485/1946136/post"
    },
    "service-remains": {
      badge: "民眾服務",
      badgeStyle: "orange",
      title: "寵物遺體處理業務",
      lead: "由動物保護產業管理組承辦家中犬貓火化預約、遺體領回查詢及臺中市神岡寵物植存紀念園區遺灰植存服務。",
      cards: [
        { title: "家中犬貓火化預約", text: "週一至週五上班時間（例假日除外）；后里專線 04-25588024。", phone: "04-23814978", accent: "orange" },
        { title: "遺體領回與遺灰植存", text: "神岡寵物植存紀念園區提供網路登記表、SOP 與委託書下載。", phone: "04-25588024", accent: "green" }
      ],
      bullets: [
        "街道犬貓遺體請撥打臺中市民一碼通 1999，或聯繫清潔隊各區隊協助處理。",
        "相關表單（遺灰植存登記表、焚化申請書、委託書、寵物死亡除戶表）請至官網下載。"
      ],
      url: "https://www.animal.taichung.gov.tw/1533596/post"
    },
    "go-happy": {
      badge: "認養加值服務",
      badgeStyle: "green",
      title: "GO幸福送養專車送愛到家",
      lead: "辦妥認養程序後，如無合適車輛或運輸籠，可現場填單申請免費載運（以中大型犬隻優先）。",
      cards: [
        { title: "服務範圍", text: "臺中市轄區為主；鄰近南投、苗栗、彰化請洽園區專案人員。", accent: "green" },
        { title: "出車時段", text: "每週一至週五安排載運，並於前 1 日電話通知飼主。", accent: "yellow" }
      ],
      bullets: ["爽約 3 次（含）以上或經認養犬貓再次棄養者，動保處得拒絕該員申請。"],
      url: "https://www.animal.taichung.gov.tw/1521448/1521481/1521486/1521491/1533641/post"
    },
    "adopt-together": {
      badge: "友善社區合作",
      badgeStyle: "orange",
      title: "「益起認養吧」計畫",
      lead: "公益無償合作計畫，臺中市逾 60 家友善商家成為流浪犬貓認養站，讓毛孩更接近幸福的起點。",
      cards: [
        { title: "洽詢與企業申請", text: "承辦單位：動物收容組，提供計畫書 PDF 與申請表 DOCX/ODT 下載。", phone: "04-25588024", accent: "orange" }
      ],
      bullets: ["合作據點包含東森寵物雲、魚中魚、奧斯卡、寵物公園、浪浪別哭等臺中門市。"],
      url: "https://www.animal.taichung.gov.tw/1521448/1521481/1521486/1935467/1935473/post"
    },
    surrender: {
      badge: "前置媒合規定",
      badgeStyle: "yellow",
      title: "市民不擬續養與送養佈告欄",
      lead: "請審慎珍惜每一條生命。僅受理設籍臺中市市民且登記滿 60 日，並完成 60 日線上媒合公告後始得送交。",
      cards: [
        { title: "相關規費", text: "不擬續養費 NT$ 6,000（狂犬病逾期疫苗費 NT$ 140）。", accent: "yellow" },
        { title: "受理時間", text: "兩園區每週一、二、四、六 13:30–16:00（需攜身分證正本與影本）。", phone: "04-23850949", accent: "green" }
      ],
      bullets: [
        "須先至官網「寵物送領養佈告欄」刊登至少 60 日（人工審核約 3 工作天）仍未尋得新飼主。",
        "完成手續後依《動物保護法》第 33-1 條列入禁止飼養名單。"
      ],
      url: "https://www.animal.taichung.gov.tw/1521495/Nodelist"
    },
    volunteer: {
      badge: "志工專區",
      badgeStyle: "green",
      title: "動物之家志工招募",
      lead: "歡迎熱愛動物、樂於服務的您加入志工行列，一起協助毛孩散步互動、照護環境與生命教育推廣。",
      cards: [
        { title: "南屯園區洽詢", text: "臺中市南屯區中台路 601 號", phone: "04-23850949", accent: "green" },
        { title: "后里園區洽詢", text: "臺中市后里區堤防路 370 號", phone: "04-25588024", accent: "orange" }
      ],
      bullets: ["招募詳情與報名方式請前往臺中市動物保護防疫處官方網站查閱最新公告。"],
      url: "https://www.animal.taichung.gov.tw/1521448/1521481"
    },
    welfare: {
      badge: "資訊公開",
      badgeStyle: "green",
      title: "管理策略及動物福利指標",
      lead: "依《動物保護法》第 14 條第 3 項及《公立動物收容處所管理規則》第 18 條規定公開（最後異動：2026-01-20）。",
      cards: [
        { title: "公開下載文件（4 份 PDF）", text: "動物之家管理作業流程、管理策略及動物福利指標、管理作業流程附件、公立動物收容處所管理規則。", accent: "green" }
      ],
      bullets: ["完整量化指標與附件表格請至臺中市動物保護防疫處官方頁面下載。"],
      url: "https://www.animal.taichung.gov.tw/1521448/1521481/3771975/3788111/post"
    }
  }
};
