/* =========================================================
   臺中市動物之家 — 官方實測資料集（Phase 1 & Phase 2）
   資料來源：https://www.animal.taichung.gov.tw/1521448/1521481
   （所有電話、地址、醫院、車號與檔案下載皆直接擷取自官方頁面）
   ========================================================= */

window.HZ_GOV_DATA = {
  // Phase 1-1: 13 家委辦急難救助合約動物醫院（/1805307/Lpsimplelist）
  emergencyHospitals: [
    { name: "長和動物醫院", district: "南區", addr: "臺中市南區國光路45號", phone: "04-22219626", er: "一般門診／委辦急難救助" },
    { name: "美安家畜醫院", district: "西區", addr: "臺中市西區民生路380號", phone: "04-23026441", er: "一般門診／委辦中途收容" },
    { name: "全國動物醫院", district: "西區", addr: "臺中市西區五權八街100號", phone: "04-23710496", er: "24 小時營業", highlight: "24h" },
    { name: "東南動物醫院", district: "北屯區", addr: "臺中市北屯區崇德路二段30號", phone: "04-22960753", er: "營業時間急診免預約", highlight: "er" },
    { name: "永昌動物醫院", district: "北屯區", addr: "臺中市北屯區北屯路32號", phone: "04-22356236", er: "夜間急診：週一至日 21:00–22:00", highlight: "night" },
    { name: "吉美動物醫院", district: "西屯區", addr: "臺中市西屯區大墩十八街120號一樓及地下一樓", phone: "04-23282315", er: "營業時間急診免預約", highlight: "er" },
    { name: "金生動物醫院", district: "南屯區", addr: "臺中市南屯區大墩路671號1樓", phone: "04-23282369", er: "一般門診／委辦中途收容" },
    { name: "大原動物醫院", district: "南屯區", addr: "臺中市南屯區黎明路二段165號1樓", phone: "04-23891108", er: "一般門診／委辦急難救助" },
    { name: "毛大夫動物診所", district: "南屯區", addr: "臺中市南屯區保安十街117號", phone: "04-23588023", er: "一般門診／委辦中途收容" },
    { name: "中一動物醫院", district: "大里區", addr: "臺中市大里區西榮路201號", phone: "04-24814507", er: "一般門診／委辦急難救助" },
    { name: "安生動物醫院", district: "太平區", addr: "臺中市太平區新興路219號", phone: "04-23607399", er: "一般門診／委辦中途收容" },
    { name: "全科動物醫院", district: "太平區", addr: "臺中市太平區大興路60號1樓", phone: "04-23934689", er: "一般門診／委辦中途收容" },
    { name: "中山動物醫院", district: "沙鹿區", addr: "臺中市沙鹿區臺灣大道7段1000號", phone: "04-26622403", er: "營業時間急診免預約", highlight: "er" }
  ],

  emergencyFiles: [
    { label: "臺中市急難動物救援標準作業程序（PDF）", url: "https://www.animal.taichung.gov.tw/media/518569/臺中市急難動物救援標準作業程序.pdf" },
    { label: "危難動物救援相關作業受委託單位應注意事項（PDF）", url: "https://www.animal.taichung.gov.tw/media/1265529/危難動物救援相關作業受委託單位應注意事項.pdf" },
    { label: "協助犬貓脫困 Q&A 指引（官網專頁）", url: "https://www.animal.taichung.gov.tw/3704962/post" }
  ],

  // Phase 1-2: 捕犬通報、防詐辨識與誘捕籠借用管理辦法
  dogReport: {
    vehicles: [
      { plate: "4566-C3", desc: "小型貨車（白底），車身側面印有黑色「台中市動物保護防疫處」字樣" },
      { plate: "0930-P3", desc: "小型貨車（白底），動物管制勤務車" },
      { plate: "0931-P3", desc: "小型貨車（白底），動物管制勤務車" },
      { plate: "0932-P3", desc: "小型貨車（白底），動物管制勤務車" },
      { plate: "ANQ-3223", desc: "小型貨車（白底），動物管制勤務車" },
      { plate: "ANQ-5315", desc: "小型貨車（白底），動物管制勤務車" },
      { plate: "0923-P3", desc: "小型貨車（白底），動物管制勤務車" },
      { plate: "0926-P3", desc: "小型貨車（白底），動物管制勤務車" }
    ],
    sopSteps: [
      "受理對象以兇猛具攻擊性、病重犬隻及未絕育母犬為優先，針對民眾陳情及遊蕩犬群聚熱點辦理。",
      "通報人須提供真實姓名並配合到現場確認通報事項（不受理匿名舉報）。",
      "固定組出勤時間為每日 08:00–17:00，非上班時間請撥臺中市民一碼通 1999。",
      "捕獲犬隻當日送交臺中市動物之家點交收容，勤務車輛與器具每日完成消毒。"
    ],
    trapRules: [
      "借用資格：限戶籍設於臺中市之市民，且無違反《動物保護法》情事（其他事由得經里長代為申請）。",
      "申請用途：限救援緊急危難犬貓，或供流浪犬貓絕育使用。",
      "借用數量與期限：每人限借 1 具、借期 1 週（經同意得展延 1 次，最多再 1 週）。",
      "費用與保管：免費借用（須附身分證正反面影本），遺失或損壞須照價賠償；捕獲後應妥善照護並立即通知動保處。"
    ],
    files: [
      { label: "流浪犬精準捕捉標準作業程序流程圖（SOP）", url: "https://www.animal.taichung.gov.tw/media/950420/臺中市流浪犬精準捕捉標準作業程序流程圖-sop.jpg" },
      { label: "臺中市動物之家收容動物點交表（PDF）", url: "https://www.animal.taichung.gov.tw/media/261693/8612121385.pdf" },
      { label: "流浪犬人道捕捉管制單（圖檔）", url: "https://www.animal.taichung.gov.tw/media/261694/86121202169.jpg" },
      { label: "臺中市誘捕籠借用管理辦法（官網全文）", url: "https://www.animal.taichung.gov.tw/1533388/post" }
    ]
  },

  // Phase 1-3: 雙園區介紹與預約導覽
  parks: [
    {
      id: "nantun",
      name: "臺中市動物之家・南屯園區",
      built: "民國 90 年 10 月 10 日啟用｜面積約 11,900 平方公尺",
      addr: "臺中市南屯區中台路 601 號",
      phone: "04-23850949",
      fax: "04-23851024",
      zones: "行政中心、犬貓認領養區、隔離作業區（附設免費停車位）",
      drive: [
        "臺灣大道 → 遊園路 → 臺中監理所 → 約 1 公里 → 中台路（望高寮碉堡區附近）→ 南屯園區",
        "永春南路（嶺東科技大學）→ 臺中監獄圓環左轉 → 中臺社區 → 中台路 → 望高寮碉堡區 → 南屯園區"
      ],
      bus: "中鹿客運 30、99、355｜台中客運 323（至「動物之家南屯園區」站）",
      accent: "green"
    },
    {
      id: "houli",
      name: "臺中市動物之家・后里園區",
      built: "民國 91 年 10 月 17 日竣工｜面積約 6,342 平方公尺",
      addr: "臺中市后里區堤防路 370 號",
      phone: "04-25588024",
      fax: "04-25581480",
      zones: "行政中心、收容作業區、動物互動場地（附設免費停車位與 YouBike 2.0 站點）",
      drive: [
        "豐原大道 → 三豐路（往后里方向）→ 過后豐大橋 → 左轉枋寮路約 1 公里 → 后里園區",
        "國道 1 號 → 國道 4 號豐原交流道下 → 三豐路 → 后豐大橋 → 枋寮路約 1 公里 → 后里園區"
      ],
      bus: "后里車站搭 155／811、豐原客運總站搭 92／213／215 至正隆紙廠步行 1.6 km；或豐原轉運中心搭 888 直達「動物之家后里園區」站",
      accent: "yellow"
    }
  ],

  tourFiles: [
    { label: "南屯園區導覽解說申請書（PDF）", url: "https://www.animal.taichung.gov.tw/media/780148/臺中市動物之家南屯園區導覽解說申請書.pdf" },
    { label: "南屯園區導覽解說申請書（ODT）", url: "https://www.animal.taichung.gov.tw/media/780147/臺中市動物之家南屯園區導覽解說申請書.odt" },
    { label: "后里園區導覽解說申請書（PDF）", url: "https://www.animal.taichung.gov.tw/media/690051/臺中市動物之家后里園區導覽解說申請書.pdf" },
    { label: "后里園區導覽解說申請書（ODT）", url: "https://www.animal.taichung.gov.tw/media/690052/臺中市動物之家后里園區導覽解說申請書.odt" }
  ],

  // Phase 2-1: 寵物遺體處理業務（/1533596/post）
  remains: {
    files: [
      { label: "臺中市寵物植存紀念園區營業規章（PDF）", url: "https://www.animal.taichung.gov.tw/media/1167078/臺中市寵物植存紀念園區營業規章.pdf" },
      { label: "寵物屍體遺灰植存標準作業流程（PDF）", url: "https://www.animal.taichung.gov.tw/media/1036288/寵物屍體遺灰植存標準作業流程.pdf" },
      { label: "寵物遺灰植存預約登記表（PDF）", url: "https://www.animal.taichung.gov.tw/media/1036286/臺中市寵物植存紀念園區寵物遺灰植存預約登記表.pdf" },
      { label: "寵物遺灰植存預約登記表（DOCX）", url: "https://www.animal.taichung.gov.tw/media/1036287/臺中市寵物植存紀念園區寵物遺灰植存預約登記表.docx" },
      { label: "委託寵物屍體焚化處理標準作業流程（PDF）", url: "https://www.animal.taichung.gov.tw/media/681035/受理民眾委託寵物屍體焚化處理標準作業流程.pdf" },
      { label: "寵物屍體處理及焚化申請書（DOC）", url: "https://www.animal.taichung.gov.tw/media/646965/臺中市動物保護防疫處寵物屍體處理及焚化申請書.doc" },
      { label: "寵物屍體處理及焚化申請書（ODT）", url: "https://www.animal.taichung.gov.tw/media/646966/臺中市動物保護防疫處寵物屍體處理及焚化申請書.odt" },
      { label: "寵物委託焚化委託書（ODT）", url: "https://www.animal.taichung.gov.tw/media/474915/71079205475.odt" },
      { label: "寵物死亡除戶表（DOCX）", url: "https://www.animal.taichung.gov.tw/media/474916/71079214857.docx" },
      { label: "街犬貓遺體處理流程圖（PDF）", url: "https://www.animal.taichung.gov.tw/media/1385000/街犬貓遺體處理流程圖.pdf" },
      { label: "臺中市清潔隊各區隊地址電話（PDF）", url: "https://www.animal.taichung.gov.tw/media/474918/710714555557.pdf" }
    ]
  },

  // Phase 2-2: 管理策略及動物福利指標（/3771975/3788111/post）
  welfare: {
    files: [
      { label: "動物之家管理作業流程（PDF）", url: "https://www.animal.taichung.gov.tw/media/1308097/動物之家管理作業流程.pdf" },
      { label: "管理策略及動物福利指標（PDF）", url: "https://www.animal.taichung.gov.tw/media/1308096/管理策略及動物福利指標.pdf" },
      { label: "管理作業流程附件（PDF）", url: "https://www.animal.taichung.gov.tw/media/1308095/管理作業流程附件.pdf" },
      { label: "公立動物收容處所管理規則（PDF）", url: "https://www.animal.taichung.gov.tw/media/1308090/公立動物收容處所管理規則.pdf" }
    ]
  }
};
