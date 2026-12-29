/* =========================================================
   橫向測試版專用擴充示意資料（3×5 卡片與多頁翻頁測試）
   不修改正式首頁 data.js，避免影響正式站內容
   ========================================================= */

window.HZ_PREVIEW_DATA = (() => {
  const dogEntries = [
    {
      name: "小橘", code: "NT-D102", park: "南屯園區", age: "3 歲", sex: "公", size: "中型犬",
      breed: "米克斯犬", color: "黃棕色", temperament: "親人活潑、愛散步",
      vaccinated: "狂犬病疫苗、八合一疫苗", rescueLocation: "南屯區文心南路",
      specialCondition: "無", dewormed: true, neutered: true, status: "開放認養",
      border: "orange", img: "./assets/dog-xiaoju.jpg",
      note: "已適應牽繩散步，聽到呼叫會主動靠近，適合第一次飼養狗狗的家庭。"
    },
    {
      name: "黑豆", code: "HL-D087", park: "后里園區", age: "4 歲", sex: "母", size: "中型犬",
      breed: "臺灣犬混種", color: "純黑色", temperament: "溫馴穩定、忠心",
      vaccinated: "狂犬病疫苗、十合一疫苗", rescueLocation: "后里區甲后路",
      specialCondition: "無", dewormed: true, neutered: true, status: "開放認養",
      border: "green", img: "./assets/dog-heidou.jpg",
      note: "學習指令速度快，對陌生人表現禮貌且不愛吠叫。"
    },
    {
      name: "阿可", code: "NT-D119", park: "南屯園區", age: "5 歲", sex: "公", size: "中型犬",
      breed: "米克斯犬", color: "白底棕斑", temperament: "開朗親人、稍害羞",
      vaccinated: "狂犬病疫苗", rescueLocation: "西屯區中科路",
      specialCondition: "右後肢舊傷追蹤中", dewormed: true, neutered: true, status: "療養中",
      border: "yellow", img: "./assets/dog-ake.jpg",
      note: "目前由獸醫師安排復健散步，預計復原後開放認養登記。"
    },
    {
      name: "豆漿", code: "PT-D041", park: "益起認養吧合作站", age: "2 歲", sex: "母", size: "中型犬",
      breed: "米克斯犬", color: "奶油白", temperament: "溫柔安靜、親孩童",
      vaccinated: "狂犬病疫苗、十合一疫苗", rescueLocation: "北屯區崇德路",
      specialCondition: "無", dewormed: true, neutered: true, status: "開放認養",
      border: "orange", img: "./assets/dog-doujiang.jpg",
      note: "喜歡在陽光下打盹，與其他溫和狗狗相處良好。"
    },
    {
      name: "花生", code: "NT-D128", park: "南屯園區", age: "1 歲", sex: "公", size: "中小型犬",
      breed: "米克斯犬", color: "淺黃色", temperament: "精力充沛、愛玩球",
      vaccinated: "狂犬病疫苗、八合一疫苗", rescueLocation: "大里區國光路",
      specialCondition: "無", dewormed: true, neutered: true, status: "開放認養",
      border: "yellow", img: "./assets/dog-xiaoju.jpg",
      note: "適合喜歡戶外運動與帶毛孩去公園跑跳的認養人。"
    },
    {
      name: "烏龍", code: "HL-D095", park: "后里園區", age: "6 歲", sex: "公", size: "大型犬",
      breed: "米克斯犬", color: "黑色", temperament: "沉穩體貼、守禮",
      vaccinated: "狂犬病疫苗、十合一疫苗", rescueLocation: "豐原區豐勢路",
      specialCondition: "關節需補充保養", dewormed: true, neutered: true, status: "開放認養",
      border: "green", img: "./assets/dog-heidou.jpg",
      note: "中大型犬可申請 GO幸福送養專車免費送愛到家服務。"
    },
    {
      name: "布丁", code: "NT-D134", park: "南屯園區", age: "3 歲", sex: "母", size: "小型犬",
      breed: "米克斯犬", color: "米黃色", temperament: "黏人愛撒嬌",
      vaccinated: "狂犬病疫苗", rescueLocation: "南區復興路",
      specialCondition: "皮膚輕微過敏治療中", dewormed: true, neutered: false, status: "療養中",
      border: "orange", img: "./assets/dog-doujiang.jpg",
      note: "療程結束並完成絕育手術後即會開放認養。"
    },
    {
      name: "麥芽", code: "HL-D101", park: "后里園區", age: "2 歲", sex: "公", size: "中型犬",
      breed: "米克斯犬", color: "棕白雙色", temperament: "好奇友善、愛零食",
      vaccinated: "狂犬病疫苗、八合一疫苗", rescueLocation: "潭子區雅潭路",
      specialCondition: "無", dewormed: true, neutered: true, status: "開放認養",
      border: "yellow", img: "./assets/dog-ake.jpg",
      note: "會坐下與握手基本口令，親近志工且容易引導。"
    },
    {
      name: "阿肥", code: "NT-D140", park: "南屯園區", age: "4 歲", sex: "公", size: "中型犬",
      breed: "米克斯犬", color: "橘黃色", temperament: "樂天開朗、貪吃",
      vaccinated: "狂犬病疫苗、十合一疫苗", rescueLocation: "烏日區中山路",
      specialCondition: "體重需適度控制", dewormed: true, neutered: true, status: "開放認養",
      border: "green", img: "./assets/dog-xiaoju.jpg",
      note: "建議搭配定時定量飲食與每日 30 分鐘輕鬆散步。"
    },
    {
      name: "墨寶", code: "NT-D145", park: "南屯園區", age: "1.5 歲", sex: "母", size: "中型犬",
      breed: "臺灣犬混種", color: "黑棕色", temperament: "機靈聰明、愛陪伴",
      vaccinated: "狂犬病疫苗、八合一疫苗", rescueLocation: "太平區中興東路",
      specialCondition: "無", dewormed: true, neutered: true, status: "開放認養",
      border: "orange", img: "./assets/dog-heidou.jpg",
      note: "剛到新環境會稍微觀察，熟識後非常喜歡討摸。"
    },
    {
      name: "饅頭", code: "PT-D052", park: "益起認養吧合作站", age: "3 歲", sex: "公", size: "中型犬",
      breed: "米克斯犬", color: "奶油色", temperament: "溫和淡定、親人",
      vaccinated: "狂犬病疫苗、十合一疫苗", rescueLocation: "西區台灣大道",
      specialCondition: "無", dewormed: true, neutered: true, status: "開放認養",
      border: "yellow", img: "./assets/dog-doujiang.jpg",
      note: "週末會於合作友善門市見面會亮相，歡迎預約互動。"
    },
    {
      name: "阿福", code: "HL-D112", park: "后里園區", age: "5 歲", sex: "公", size: "中大型犬",
      breed: "米克斯犬", color: "白棕虎斑", temperament: "穩定愛笑、親近長輩",
      vaccinated: "狂犬病疫苗、十合一疫苗", rescueLocation: "神岡區神清路",
      specialCondition: "無", dewormed: true, neutered: true, status: "開放認養",
      border: "green", img: "./assets/dog-ake.jpg",
      note: "步伐穩重不暴衝，非常適合陪伴慢走散步。"
    },
    {
      name: "栗子", code: "NT-D151", park: "南屯園區", age: "2 歲", sex: "母", size: "中型犬",
      breed: "米克斯犬", color: "暖棕色", temperament: "溫順愛搖尾",
      vaccinated: "狂犬病疫苗、八合一疫苗", rescueLocation: "龍井區沙田路",
      specialCondition: "無", dewormed: true, neutered: true, status: "開放認養",
      border: "orange", img: "./assets/dog-xiaoju.jpg",
      note: "已習慣室內定點如廁，外出也配合度很高。"
    },
    {
      name: "炭烤", code: "HL-D118", park: "后里園區", age: "3 歲", sex: "公", size: "中型犬",
      breed: "米克斯犬", color: "全黑色", temperament: "溫柔謹慎",
      vaccinated: "狂犬病疫苗、十合一疫苗", rescueLocation: "大雅區民生路",
      specialCondition: "無", dewormed: true, neutered: true, status: "開放認養",
      border: "green", img: "./assets/dog-heidou.jpg",
      note: "需要幾天建立安全感，熟悉後是個超貼心的小跟班。"
    },
    {
      name: "奶泡", code: "NT-D160", park: "南屯園區", age: "4 歲", sex: "母", size: "中小型犬",
      breed: "米克斯犬", color: "象牙白", temperament: "平靜友善",
      vaccinated: "狂犬病疫苗", rescueLocation: "北區進化路",
      specialCondition: "無", dewormed: true, neutered: true, status: "開放認養",
      border: "yellow", img: "./assets/dog-doujiang.jpg",
      note: "喜歡安靜窩在柔軟睡墊上，適合公寓型家庭。"
    },
    {
      name: "斑比", code: "NT-D166", park: "南屯園區", age: "2.5 歲", sex: "公", size: "中型犬",
      breed: "米克斯犬", color: "白底棕斑", temperament: "愛笑外向、喜歡社交",
      vaccinated: "狂犬病疫苗、十合一疫苗", rescueLocation: "沙鹿區鎮南路",
      specialCondition: "無", dewormed: true, neutered: true, status: "開放認養",
      border: "orange", img: "./assets/dog-ake.jpg",
      note: "與園內多數犬隻都能和平共處，非常適合當家中二寶。"
    },
    {
      name: "地瓜", code: "HL-D124", park: "后里園區", age: "1 歲", sex: "公", size: "中型犬",
      breed: "米克斯犬", color: "橘棕色", temperament: "天真愛玩、黏人",
      vaccinated: "狂犬病疫苗、八合一疫苗", rescueLocation: "東勢區豐勢路",
      specialCondition: "無", dewormed: true, neutered: true, status: "開放認養",
      border: "yellow", img: "./assets/dog-xiaoju.jpg",
      note: "目前正值學習黃金期，歡迎有耐心的家人一起成長。"
    },
    {
      name: "芝麻糊", code: "NT-D171", park: "南屯園區", age: "6 歲", sex: "母", size: "中型犬",
      breed: "臺灣犬混種", color: "黑亮色", temperament: "穩重貼心、不挑食",
      vaccinated: "狂犬病疫苗、十合一疫苗", rescueLocation: "霧峰區中正路",
      specialCondition: "齒齦定期清潔保養", dewormed: true, neutered: true, status: "開放認養",
      border: "green", img: "./assets/dog-heidou.jpg",
      note: "已經是成熟的溫柔大姊姊，不太會亂咬家具。"
    }
  ];

  const catEntries = [
    {
      name: "米米", code: "NT-C214", park: "南屯園區", age: "1 歲", sex: "母", size: "成貓",
      breed: "米克斯貓", color: "銀虎斑", temperament: "好奇愛玩逗貓棒",
      vaccinated: "狂犬病疫苗、三合一疫苗", rescueLocation: "南區興大路",
      specialCondition: "無", dewormed: true, neutered: true, status: "開放認養",
      border: "yellow", img: "./assets/cat-mimi.jpg",
      note: "喜歡坐在窗邊看小鳥，會自己使用松木砂貓砂盆。"
    },
    {
      name: "南瓜", code: "HL-C158", park: "后里園區", age: "2 歲", sex: "母", size: "成貓",
      breed: "米克斯貓", color: "橘白花色", temperament: "親人愛撒嬌、呼嚕聲大",
      vaccinated: "狂犬病疫苗、三合一疫苗", rescueLocation: "后里區民生路",
      specialCondition: "無", dewormed: true, neutered: true, status: "開放認養",
      border: "orange", img: "./assets/cat-nangua.jpg",
      note: "一開籠門就會主動蹭手討摸，非常適合家庭陪伴。"
    },
    {
      name: "奶油", code: "NT-C231", park: "南屯園區", age: "3 歲", sex: "公", size: "成貓",
      breed: "米克斯長毛", color: "奶油黃", temperament: "淡定親人、愛被梳毛",
      vaccinated: "狂犬病疫苗、三合一疫苗", rescueLocation: "西屯區逢甲路",
      specialCondition: "無", dewormed: true, neutered: true, status: "開放認養",
      border: "green", img: "./assets/cat-naiyou.jpg",
      note: "毛量蓬鬆柔軟，建議每週協助梳理兩到三次避免打結。"
    },
    {
      name: "芝麻", code: "HP-C093", park: "中途動物醫院", age: "1 歲", sex: "母", size: "成貓",
      breed: "米克斯貓", color: "三花色", temperament: "溫柔安靜、親近人",
      vaccinated: "狂犬病疫苗", rescueLocation: "大里區德芳南路",
      specialCondition: "術後休養中", dewormed: true, neutered: true, status: "療養中",
      border: "orange", img: "./assets/cat-zhima.jpg",
      note: "目前由合作動物醫院照護中，精神食慾均良好。"
    },
    {
      name: "芋圓", code: "NT-C238", park: "南屯園區", age: "4 歲", sex: "公", size: "成貓",
      breed: "米克斯貓", color: "銀黑虎斑", temperament: "穩重黏人、愛趴大腿",
      vaccinated: "狂犬病疫苗、三合一疫苗", rescueLocation: "北屯區松竹路",
      specialCondition: "貓愛滋（FIV+），建議單貓或同狀況家庭", dewormed: true, neutered: true, status: "開放認養",
      border: "yellow", img: "./assets/cat-mimi.jpg",
      note: "貓愛滋不傳染人類與狗，日常只要維持室內乾淨、均衡飲食即可長壽健康。"
    },
    {
      name: "橘子", code: "HL-C164", park: "后里園區", age: "1.5 歲", sex: "公", size: "成貓",
      breed: "米克斯貓", color: "全橘虎斑", temperament: "貪吃活潑、親貓",
      vaccinated: "狂犬病疫苗、三合一疫苗", rescueLocation: "豐原區圓環東路",
      specialCondition: "無", dewormed: true, neutered: true, status: "開放認養",
      border: "orange", img: "./assets/cat-nangua.jpg",
      note: "看到罐頭會開心小碎步，很適合跟原本就親貓的夥伴作伴。"
    },
    {
      name: "奶酪", code: "PT-C072", park: "益起認養吧合作站", age: "2 歲", sex: "母", size: "成貓",
      breed: "米克斯貓", color: "淡奶油色", temperament: "乖巧文靜、聲音輕柔",
      vaccinated: "狂犬病疫苗、三合一疫苗", rescueLocation: "西區精誠路",
      specialCondition: "無", dewormed: true, neutered: true, status: "開放認養",
      border: "green", img: "./assets/cat-naiyou.jpg",
      note: "非常適合上班族或喜歡安靜居家氛圍的認養人。"
    },
    {
      name: "湯圓妹", code: "NT-C245", park: "南屯園區", age: "2 歲", sex: "母", size: "成貓",
      breed: "米克斯貓", color: "橘黑三花", temperament: "撒嬌又帶點小個性",
      vaccinated: "狂犬病疫苗、三合一疫苗", rescueLocation: "南屯區大墩路",
      specialCondition: "無", dewormed: true, neutered: true, status: "開放認養",
      border: "orange", img: "./assets/cat-zhima.jpg",
      note: "喜歡高處貓跳台，建議認養人家中做好防護紗窗與陽台防護網。"
    },
    {
      name: "灰灰", code: "HL-C170", park: "后里園區", age: "3 歲", sex: "公", size: "成貓",
      breed: "米克斯貓", color: "灰虎斑", temperament: "害羞慢熱、熟悉後超黏",
      vaccinated: "狂犬病疫苗、三合一疫苗", rescueLocation: "大甲區蔣公路",
      specialCondition: "貓愛滋（FIV+），建議室內單貓飼養", dewormed: true, neutered: true, status: "開放認養",
      border: "yellow", img: "./assets/cat-mimi.jpg",
      note: "剛到新家會先躲藏幾天，給予溫柔陪伴後就會翻肚睡覺。"
    },
    {
      name: "地瓜球", code: "NT-C252", park: "南屯園區", age: "8 個月", sex: "公", size: "亞成貓",
      breed: "米克斯貓", color: "橘白色", temperament: "愛跑酷、好奇心旺盛",
      vaccinated: "三合一疫苗", rescueLocation: "北區健行路",
      specialCondition: "無", dewormed: true, neutered: false, status: "開放認養",
      border: "orange", img: "./assets/cat-nangua.jpg",
      note: "年齡將達絕育標準，認養時將提供絕育追蹤說明與補助資訊。"
    },
    {
      name: "布蕾", code: "NT-C260", park: "南屯園區", age: "4 歲", sex: "母", size: "成貓",
      breed: "米克斯長毛", color: "米橘色", temperament: "溫柔佛系、愛曬太陽",
      vaccinated: "狂犬病疫苗、三合一疫苗", rescueLocation: "太平區樹孝路",
      specialCondition: "無", dewormed: true, neutered: true, status: "開放認養",
      border: "green", img: "./assets/cat-naiyou.jpg",
      note: "個性穩定不護食，非常適合新手貓奴。"
    },
    {
      name: "小花", code: "HL-C179", park: "后里園區", age: "2.5 歲", sex: "母", size: "成貓",
      breed: "米克斯貓", color: "三花色", temperament: "親人活潑、會踏踏",
      vaccinated: "狂犬病疫苗、三合一疫苗", rescueLocation: "清水區中山路",
      specialCondition: "無", dewormed: true, neutered: true, status: "開放認養",
      border: "yellow", img: "./assets/cat-zhima.jpg",
      note: "喜歡肉泥零食，剪指甲時配合度相當高。"
    },
    {
      name: "芝麻糊貓", code: "NT-C266", park: "南屯園區", age: "3 歲", sex: "公", size: "成貓",
      breed: "米克斯貓", color: "棕虎斑", temperament: "沉穩體貼、親人",
      vaccinated: "狂犬病疫苗、三合一疫苗", rescueLocation: "大肚區沙田路",
      specialCondition: "無", dewormed: true, neutered: true, status: "開放認養",
      border: "green", img: "./assets/cat-mimi.jpg",
      note: "叫聲溫柔像小鳥，會主動坐在門邊等家人下班。"
    },
    {
      name: "芒果", code: "PT-C085", park: "益起認養吧合作站", age: "1 歲", sex: "公", size: "成貓",
      breed: "米克斯貓", color: "亮橘色", temperament: "愛撒嬌、好相處",
      vaccinated: "狂犬病疫苗、三合一疫苗", rescueLocation: "北屯區崇德二路",
      specialCondition: "無", dewormed: true, neutered: true, status: "開放認養",
      border: "orange", img: "./assets/cat-nangua.jpg",
      note: "目前在合作友善認養站等待有緣人，可直接現場互動。"
    },
    {
      name: "棉花糖", code: "HL-C183", park: "后里園區", age: "5 歲", sex: "母", size: "成貓",
      breed: "米克斯長毛", color: "奶油白", temperament: "優雅安靜、偶爾調皮",
      vaccinated: "狂犬病疫苗、三合一疫苗", rescueLocation: "神岡區中山路",
      specialCondition: "無", dewormed: true, neutered: true, status: "開放認養",
      border: "yellow", img: "./assets/cat-naiyou.jpg",
      note: "飲食規律不挑嘴，喜歡在紙箱裡午睡。"
    },
    {
      name: "彩花", code: "NT-C274", park: "南屯園區", age: "2 歲", sex: "母", size: "成貓",
      breed: "米克斯貓", color: "白底三花", temperament: "聰明親人、喜歡躲貓貓",
      vaccinated: "狂犬病疫苗、三合一疫苗", rescueLocation: "霧峰區林森路",
      specialCondition: "無", dewormed: true, neutered: true, status: "開放認養",
      border: "orange", img: "./assets/cat-zhima.jpg",
      note: "已完成基礎健檢與驅蟲，期待一個永久溫暖的家。"
    }
  ];

  const baseLost = (window.V2_DATA && window.V2_DATA.lostPets) ? window.V2_DATA.lostPets : [];
  const extraLost = [
    { id: "lost-d5", species: "犬", name: "阿黃", area: "北區・中友百貨周邊", date: "2026-12-11", feature: "土黃色米克斯・紅繩項圈", status: "協尋中", border: "orange", img: "./assets/dog-xiaoju.jpg", code: "L-D008", phone: "04-23850949", desc: "晚間散步時受驚嚇掙脫，若有目擊請協助拍照並通報。" },
    { id: "lost-c5", species: "貓", name: "米花", area: "西屯區・秋紅谷旁", date: "2026-12-10", feature: "三花母貓・黃色鈴鐺項圈", status: "協尋中", border: "yellow", img: "./assets/cat-zhima.jpg", code: "L-C010", phone: "04-23850949", desc: "外出就醫途中開籠跑出，膽小怕生，發現請輕聲安撫並聯絡。" },
    { id: "lost-d6", species: "犬", name: "黑米", area: "大雅區・大雅公園", date: "2026-12-09", feature: "黑色立耳中型犬・白腳套", status: "協尋中", border: "green", img: "./assets/dog-heidou.jpg", code: "L-D007", phone: "04-25588024", desc: "已植入晶片，對呼喚名字會有反應，煩請熱心民眾協助留意。" },
    { id: "lost-c6", species: "貓", name: "橘白成貓", area: "潭子區・潭雅神綠園道", date: "2026-12-08", feature: "橘白花色・未掃得晶片", status: "拾獲待認領", border: "orange", img: "./assets/cat-nangua.jpg", code: "HL-F039", phone: "04-25588024", desc: "民眾拾獲送交后里園區暫置，掃描無晶片紀錄，請疑似飼主攜證件與照片核對。" },
    { id: "lost-d7", species: "犬", name: "奶油米克斯犬", area: "烏日區・高鐵站周邊", date: "2026-12-07", feature: "奶油色中型犬・未掃得晶片", status: "拾獲待認領", border: "yellow", img: "./assets/dog-doujiang.jpg", code: "NT-F082", phone: "04-23850949", desc: "目前於南屯園區照護中，尚無法確認身分，歡迎疑似飼主前來比對。" },
    { id: "lost-c7", species: "貓", name: "奶油捲", area: "南區・健康公園", date: "2026-12-06", feature: "奶油色長毛・藍灰眼睛", status: "協尋中", border: "green", img: "./assets/cat-naiyou.jpg", code: "L-C009", phone: "04-23850949", desc: "室內飼養較少出門，疑似從陽台紗窗縫隙溜出，懇請附近鄰居協助查看。" },
    { id: "lost-d8", species: "犬", name: "點點", area: "豐原區・葫蘆墩公園", date: "2026-12-05", feature: "白底棕斑・短毛親人", status: "協尋中", border: "orange", img: "./assets/dog-ake.jpg", code: "L-D006", phone: "04-25588024", desc: "個性溫馴不咬人，已植入晶片，發現請協助暫留並電洽園區。" },
    { id: "lost-c8", species: "貓", name: "銀虎斑幼貓", area: "沙鹿區・靜宜大學附近", date: "2026-12-04", feature: "銀虎斑・右耳剪耳・未掃得晶片", status: "拾獲待認領", border: "yellow", img: "./assets/cat-mimi.jpg", code: "NT-F077", phone: "04-23850949", desc: "熱心市民通報協助暫置園區，掃描無晶片紀錄，請飼主攜相關證明文件核對。" },
    { id: "lost-d9", species: "犬", name: "小黑", area: "龍井區・東海商圈", date: "2026-12-03", feature: "全黑中型犬・佩戴反光頸圈", status: "協尋中", border: "green", img: "./assets/dog-heidou.jpg", code: "L-D005", phone: "04-23850949", desc: "晚間下雨時受驚嚇跑失，請發現者聯繫動物之家協助掃描晶片。" },
    { id: "lost-c9", species: "貓", name: "橘子糕", area: "太平區・新平國小旁", date: "2026-12-02", feature: "橘白花色・尾巴尾端微捲", status: "協尋中", border: "orange", img: "./assets/cat-nangua.jpg", code: "L-C008", phone: "04-23850949", desc: "非常貪吃，若看到可先拍照記錄地點並回報飼主或撥打園區專線。" }
  ];

  const intakeReasons = ["急難救助", "民眾拾獲", "陳情", "動保事件"];

  const maskChip = (raw) => {
    const s = String(raw ?? "").trim();
    if (!s || s === "無") return "無";
    if (s.length <= 3) return "***";
    return `${s.slice(0, -3)}***`;
  };

  const adoptAll = [
    ...dogEntries.map((d, i) => {
      const hasChip = ![2, 6, 13, 16].includes(i);
      const chipRaw = hasChip ? `90007900112${String(1000 + i * 37).padStart(4, "0")}` : "無";
      return {
        ...d,
        id: `hz-dog-${i + 1}`,
        species: "dog",
        speciesLabel: "狗狗",
        source: d.park.includes("合作站") ? "認養站" : [4, 7, 12, 16].includes(i) ? "民眾送養" : "動物之家",
        intakeReason: i === 2 ? "急難救助" : intakeReasons[i % intakeReasons.length],
        chipNumber: chipRaw,
        hasChip,
        limbImpaired: [2, 11].includes(i)
      };
    }),
    ...catEntries.map((c, i) => {
      const hasChip = ![3, 8, 9, 14].includes(i);
      const chipRaw = hasChip ? `90007900224${String(2000 + i * 41).padStart(4, "0")}` : "無";
      return {
        ...c,
        id: `hz-cat-${i + 1}`,
        species: "cat",
        speciesLabel: "貓咪",
        source: c.park.includes("合作站") ? "認養站" : [5, 9, 11].includes(i) ? "民眾送養" : "動物之家",
        intakeReason: i === 3 ? "動保事件" : intakeReasons[(i + 1) % intakeReasons.length],
        chipNumber: chipRaw,
        hasChip,
        limbImpaired: [3, 10].includes(i)
      };
    })
  ];

  const districts = [
    "南屯區", "后里區", "西屯區", "西區", "北屯區", "北區", "南區", "東區",
    "中區", "大里區", "太平區", "豐原區", "烏日區", "大雅區", "潭子區",
    "神岡區", "沙鹿區", "龍井區", "大肚區", "大甲區", "清水區", "東勢區", "霧峰區"
  ];

  const sites = [
    {
      name: "臺中市動物之家・南屯園區",
      type: "公立收容園區",
      addr: "臺中市南屯區中台路 601 號",
      phone: "04-23850949",
      hours: "參觀：週一、二、四、六 13:30–16:00（認養週一至週六 13:30–16:00）",
      note: "附設免費停車場｜公車 30、99、323、355",
      accent: "green"
    },
    {
      name: "臺中市動物之家・后里園區",
      type: "公立收容園區",
      addr: "臺中市后里區堤防路 370 號",
      phone: "04-25588024",
      hours: "參觀：週一、二、四、六 13:30–16:00（認養週一至週六 13:30–16:00）",
      note: "鄰近 YouBike 2.0｜公車 155、811、92、213、215、888",
      accent: "yellow"
    },
    {
      name: "「益起認養吧」友善合作認養站",
      type: "社區合作據點（逾 60 家）",
      addr: "東森寵物雲、魚中魚、奧斯卡、寵物公園、浪浪別哭等臺中各門市",
      phone: "04-25588024",
      hours: "依各合作門市營業時間為主，建議先行致電確認現場待認養毛孩",
      note: "由動物收容組推動之公益無償認養合作據點，讓毛孩走進社區。",
      accent: "orange"
    }
  ];

  const partnerStores = [
    { name: "東森寵物雲沙鹿店", district: "沙鹿區", addr: "臺中市沙鹿區台灣大道7段281號", phone: "04-26330281" },
    { name: "東森寵物雲中清店", district: "北屯區", addr: "臺中市北屯區后庄北路11號", phone: "04-24267066" },
    { name: "東森寵物雲大雅店", district: "北區", addr: "臺中市北區中清路1段629號", phone: "04-22991000" },
    { name: "東森寵物雲逢甲店", district: "西屯區", addr: "臺中市西屯區逢甲路206號", phone: "04-24518251" },
    { name: "東森寵物雲澄清店", district: "西屯區", addr: "臺中市西屯區西屯路三段92-1號", phone: "04-24618811" },
    { name: "深耕寵物森林園區", district: "太平區", addr: "臺中市太平區山田路26巷5號", phone: "04-22759189" },
    { name: "魚中魚文心店", district: "南屯區", addr: "臺中市南屯區文心路一段372號", phone: "04-23292999" },
    { name: "魚中魚北屯店", district: "北屯區", addr: "臺中市文心路四段319號", phone: "04-22478866" },
    { name: "魚中魚南屯店", district: "南屯區", addr: "臺中市南屯區五權西路二段78、80號", phone: "04-24732266" },
    { name: "魚中魚大里店", district: "大里區", addr: "臺中市大里區國光路二段505號", phone: "04-24073388" },
    { name: "魚中魚文昌店", district: "北屯區", addr: "臺中市文心路四段806號", phone: "04-22368818" },
    { name: "魚中魚豐原店", district: "豐原區", addr: "臺中市豐原區豐原大道6段835號", phone: "04-25158666" }
  ];

  return {
    adopt: {
      dog: adoptAll.filter((x) => x.species === "dog"),
      cat: adoptAll.filter((x) => x.species === "cat"),
      other: []
    },
    lost: [...baseLost, ...extraLost].map((item, i) => {
      const noChip = (item.feature || "").includes("未掃得晶片") || (item.desc || "").includes("無晶片");
      const hasChip = !noChip && i % 3 !== 1;
      const chipRaw = hasChip ? `90007900556${String(3100 + i * 29).padStart(4, "0")}` : "無";
      const sexGuess = (item.feature || "").includes("母貓") || (item.feature || "").includes("母犬")
        ? "母"
        : i % 2 === 0 ? "公" : "母";
      return {
        ...item,
        district: (item.area || "").split("・")[0] || "臺中市",
        sex: item.sex || sexGuess,
        intakeReason: item.status.includes("拾獲") ? (i % 2 === 0 ? "民眾拾獲" : "急難救助") : intakeReasons[(i + 2) % intakeReasons.length],
        chipNumber: chipRaw,
        hasChip,
        limbImpaired: [4, 11].includes(i)
      };
    }),
    districts,
    sites,
    partnerStores,
    maskChip
  };
})();
