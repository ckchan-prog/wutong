export const REGIONS = [
  {
    id: "speyside",
    name: "斯佩賽",
    en: "Speyside",
    country: "蘇格蘭",
    summary:
      "蘇格蘭酒廠最密集的黃金產區，以優雅、甜美、果香充沛著稱。雪莉桶風格尤其受香港酒友歡迎，由清爽青蘋果到濃郁果乾朱古力皆有代表作。",
    keywords: ["熟果蜂蜜", "雪莉果乾", "優雅圓潤", "幾乎無泥煤"],
    profile: { peat: 1, fruit: 5, sherry: 5, spice: 3, body: 4 },
    distilleries: "Macallan、GlenDronach、Glenfiddich、Balvenie、Benromach、GlenAllachie",
    starter: "Glenfiddich 15 Solera / Balvenie 12 DoubleWood",
    enthusiast: "GlenDronach 15 Revival / Benromach 15 / GlenAllachie 10 Cask Strength",
    hkTip: "香港最容易買齊的產區，無論超市、酒專抑或酒吧都有大量選擇，適合聚會分享或配中式點心、叉燒。"
  },
  {
    id: "islay",
    name: "艾雷島",
    en: "Islay",
    country: "蘇格蘭",
    summary:
      "泥煤愛好者的朝聖地。大西洋海風與豐富泥煤層賦予酒液鮮明的煙燻、碘酒、海鹽、營火與藥草氣息，喝過一次就會記住的強烈個性。",
    keywords: ["煙燻泥煤", "海風鹹味", "營火烤肉", "碘酒藥草"],
    profile: { peat: 5, fruit: 2, sherry: 3, spice: 4, body: 5 },
    distilleries: "Lagavulin、Ardbeg、Laphroaig、Bruichladdich、Bowmore、Kilchoman、Bunnahabhain",
    starter: "Bowmore 12 / Bruichladdich Classic Laddie（無泥煤）",
    enthusiast: "Lagavulin 16 / Ardbeg Uigeadail / Kilchoman Sanaig",
    hkTip: "艾雷島並非全是重泥煤——Bunnahabhain 同 Bruichladdich 經典款都係無泥煤，非常適合用來打破朋友對艾雷島的刻板印象。"
  },
  {
    id: "campbeltown",
    name: "坎貝爾鎮",
    en: "Campbeltown",
    country: "蘇格蘭",
    summary:
      "曾經擁有超過 30 間酒廠的「世界威士忌之都」，如今只餘 3 間酒廠卻個個都是老饕心頭好。帶有獨特的油脂感、淡淡海風、微泥煤與礦物感（俗稱 Campbeltown Funk）。",
    keywords: ["油脂厚重", "海鹽礦物", "微煙燻", "老饕最愛"],
    profile: { peat: 3, fruit: 4, sherry: 4, spice: 4, body: 5 },
    distilleries: "Springbank（雲頂）、Glengyle（Kilkerran）、Glen Scotia",
    starter: "Glen Scotia Double Cask / Kilkerran 12",
    enthusiast: "Springbank 10 / Springbank 15 / Longrow Peated",
    hkTip: "Springbank 在香港一瓶難求且溢價高；如果想感受類似的坎貝爾鎮靈魂，Kilkerran 12 和 Glen Scotia 15 性價比高得多。"
  },
  {
    id: "highland",
    name: "高地與島嶼區",
    en: "Highlands & Islands",
    country: "蘇格蘭",
    summary:
      "蘇格蘭面積最廣、風格最多元的產區。從北高地的石楠花蜜與堅果，到天空島（Skye）與奧克尼（Orkney）的胡椒海風與細膩煙燻，變化無窮。",
    keywords: ["石楠花蜜", "海鹽胡椒", "堅果木質", "風格多元"],
    profile: { peat: 3, fruit: 4, sherry: 3, spice: 4, body: 4 },
    distilleries: "Talisker、Highland Park、Clynelish、Oban、Dalmore、Glenmorangie",
    starter: "Highland Park 12 / Glenmorangie 10",
    enthusiast: "Talisker 10 / Clynelish 14（經典蠟質油感）/ Oban 14",
    hkTip: "Clynelish 14 的蜂蠟與果香在香港老饕圈人氣極高，Talisker 10 加少許黑胡椒配生蠔更是一絕。"
  },
  {
    id: "lowland",
    name: "低地",
    en: "Lowland",
    country: "蘇格蘭",
    summary:
      "傳統上多採用三次蒸餾，風格輕盈柔和、帶青草、柑橘、白花與麥芽甜香，口感極為順滑，常作為開胃酒或炎熱天氣下的清爽之選。",
    keywords: ["三次蒸餾", "白花柑橘", "青草麥芽", "清爽順口"],
    profile: { peat: 1, fruit: 4, sherry: 2, spice: 2, body: 2 },
    distilleries: "Auchentoshan、Glenkinchie、Bladnoch、Lochlea、Daftmill",
    starter: "Auchentoshan Three Wood / Glenkinchie 12",
    enthusiast: "Bladnoch 11 / Daftmill 季節版",
    hkTip: "香港夏天濕熱，低地威士忌冰鎮純飲或做 Highball 特別舒服，亦很適合推介給剛入門的新手朋友。"
  },
  {
    id: "japan",
    name: "日本威士忌",
    en: "Japanese Whisky",
    country: "日本",
    summary:
      "以蘇格蘭工藝為師，結合日本職人對水質、發酵、調和與水楢桶（Mizunara）的極致追求，呈現出細膩、平衡、帶檀香與森系清香的東方美學。",
    keywords: ["平衡細膩", "水楢檀香", "森系清香", "調和藝術"],
    profile: { peat: 2, fruit: 5, sherry: 3, spice: 4, body: 3 },
    distilleries: "山崎、白州、響、余市、宮城峽、秩父、嘉之助、厚岸",
    starter: "Nikka From The Barrel / 白州 NAS（Highball 絕配）",
    enthusiast: "山崎 12 / 余市單一麥芽 / 秩父 Ichiro's Malt",
    hkTip: "買日威要留意「日本洋酒酒造組合」2024 正式實施的日威定義，避免買到海外原酒裝瓶的偽日威；Nikka From The Barrel 在香港性價比極高。"
  },
  {
    id: "taiwan",
    name: "台灣威士忌",
    en: "Taiwanese Whisky",
    country: "台灣",
    summary:
      "亞熱帶高溫高濕氣候令橡木桶熟成速度比蘇格蘭快 3 至 4 倍（Angel's Share 也更高），短短 4-8 年就能展現驚人的熱帶水果、焦糖與濃郁桶味。",
    keywords: ["熱帶水果", "高溫快熟", "原桶爆發力", "甜美飽滿"],
    profile: { peat: 1, fruit: 5, sherry: 4, spice: 4, body: 5 },
    distilleries: "噶瑪蘭（Kavalan）、南投酒廠（OMAR）",
    starter: "Kavalan Concertmaster / OMAR 雪莉果乾",
    enthusiast: "Kavalan Solist Vinho Barrique（葡萄酒桶原酒）/ OMAR 原桶強度",
    hkTip: "香港不少酒專都有噶瑪蘭 Solist 單桶，喜歡重口味甜美果香的人幾乎必中。"
  },
  {
    id: "usa",
    name: "美國波本與裸麥",
    en: "Bourbon & Rye",
    country: "美國",
    summary:
      "波本須含至少 51% 玉米並於全新重烘烤美國白橡木桶熟成，帶來濃郁雲呢拿、焦糖、椰絲與烘烤木香；裸麥（Rye）則更辛辣爽脆，是經典雞尾酒靈魂。",
    keywords: ["雲呢拿焦糖", "全新烘烤桶", "玉米甜感", "辛香爽脆"],
    profile: { peat: 1, fruit: 3, sherry: 1, spice: 5, body: 4 },
    distilleries: "Buffalo Trace、Maker's Mark、Wild Turkey、Woodford Reserve、Michter's",
    starter: "Maker's Mark / Woodford Reserve",
    enthusiast: "Wild Turkey Rare Breed / Blanton's Gold / Michter's US*1 Rye",
    hkTip: "香港 2024 減烈酒稅後，高價位波本（如 Blanton's、高年份單桶）入手門檻降低；平價款如 Wild Turkey 101 依然是超值口糧酒。"
  },
  {
    id: "ireland",
    name: "愛爾蘭威士忌",
    en: "Irish Whiskey",
    country: "愛爾蘭",
    summary:
      "拼寫多用 Whiskey，以三次蒸餾與獨有的「單一壺式蒸餾（Single Pot Still，混合發芽與未發芽大麥）」聞名，口感絲滑、帶餅乾、奶油、熱帶果與清爽辛香。",
    keywords: ["單一壺式蒸餾", "奶油餅乾", "絲滑易飲", "青蘋果香料"],
    profile: { peat: 1, fruit: 5, sherry: 3, spice: 3, body: 3 },
    distilleries: "Midleton（Redbreast / Spot 系列）、Bushmills、Teeling、Waterford",
    starter: "Green Spot / Jameson Black Barrel",
    enthusiast: "Redbreast 12 Cask Strength / Yellow Spot 12",
    hkTip: "Redbreast 12 是公認最被低估的寶藏級威士忌，在香港價格合理、質素極穩，送禮自飲皆宜。"
  }
];

export const CASKS = [
  {
    name: "波本桶（Ex-Bourbon）",
    wood: "美國白橡木（Quercus alba）",
    color: "#e6b85c",
    flavors: ["雲呢拿", "蜂蜜", "椰子", "柑橘", "烤麵包"],
    desc: "威士忌界最常見的基石桶型。能忠實呈現酒廠原本的酒體與果香，酒色偏淡金至金黃，清爽耐喝。",
    examples: "Glenmorangie 10、Bruichladdich Classic Laddie、Balvenie 12 Single Barrel"
  },
  {
    name: "Oloroso 雪莉桶",
    wood: "歐洲紅橡木 / 美國橡木",
    color: "#9e471a",
    flavors: ["葡萄乾", "無花果", "核桃", "肉桂豆蔻", "黑朱古力"],
    desc: "不甜（乾型）氧化熟成雪莉酒潤桶，賦予威士忌深琥珀色與飽滿果乾、堅果及木質單寧結構，是香港人最愛的「雪莉炸彈」主力。",
    examples: "Macallan 12 Sherry Oak、GlenDronach 15、Aberlour A'bunadh"
  },
  {
    name: "PX 雪莉桶（Pedro Ximénez）",
    wood: "歐洲紅橡木",
    color: "#5a2210",
    flavors: ["黑棗蜜餞", "太妃糖", "楓糖漿", "濃縮咖啡", "糖漬無花果"],
    desc: "極甜的日曬雪莉酒潤桶，酒色可深如紅棕色，口感濃郁甜美如甜品，常作為過桶（Finish）使用以增加甜感與厚度。",
    examples: "GlenDronach 12/18、Laphroaig PX Cask、Kavalan Solist PX"
  },
  {
    name: "水楢桶（Mizunara Oak）",
    wood: "日本水楢橡木（Quercus mongolica）",
    color: "#d49b4b",
    flavors: ["線香檀木", "椰奶", "丁香肉桂", "亞洲水梨", "寺廟沉香"],
    desc: "日本獨有橡木，樹幹較彎且多孔易滲漏，造桶難度極高且需較長熟成才展現標誌性的東方線香與檀木氣息。",
    examples: "山崎水楢桶限定版、Chivas 18 Mizunara、厚岸水楢桶"
  },
  {
    name: "波特桶（Ex-Port）",
    wood: "歐洲橡木",
    color: "#8f2d2d",
    flavors: ["紅莓果醬", "黑櫻桃", "紅糖", "黑胡椒", "微單寧"],
    desc: "來自葡萄牙杜羅河谷的加烈酒桶，為威士忌添上迷人的紅寶石色澤與深色莓果甜香，與微泥煤搭配效果驚豔。",
    examples: "Glenmorangie Quinta Ruban 14、Talisker Port Ruighe、Kavalan Concertmaster"
  },
  {
    name: "葡萄酒桶（STR / Red Wine）",
    wood: "法國或歐洲橡木",
    color: "#b0482e",
    flavors: ["焦糖漿果", "烤咖啡豆", "奶油太妃", "熟李子", "香料"],
    desc: "經過刨桶、烘烤、再燒炙（STR 工藝）的紅酒桶能大幅減少紅酒澀味，釋放爆發性的焦糖與熱帶果醬香氣。",
    examples: "Kavalan Solist Vinho Barrique、Kilchoman STR Cask"
  }
];

export const BOTTLES = [
  {
    id: "lagavulin-16",
    name: "樂加維林 16 年",
    en: "Lagavulin 16 Year Old",
    region: "islay",
    regionLabel: "艾雷島",
    style: "重泥煤",
    abv: "43%",
    cask: "波本桶 + 雪莉桶",
    hkPrice: "HK$680 - $820",
    desc: "艾雷島泥煤的教科書級經典，濃郁煙燻與雪莉甜潤達到極致平衡，尾韻悠長如冬夜壁爐。",
    scores: { peat: 5, fruit: 3, sherry: 4, body: 5 },
    nose: "營火木煙、海風碘味、黑茶與淡淡雪莉葡萄乾。",
    palate: "厚實帶甜，泥煤煙燻包裹著烘烤麥芽、海鹽與焦糖。",
    finish: "極為悠長，溫暖煙燻與柔和橡木辛香久久不散。",
    serve: "純飲或滴 2-3 滴室溫水打開雪莉果乾層次。"
  },
  {
    id: "ardbeg-10",
    name: "雅柏 10 年",
    en: "Ardbeg 10 Year Old",
    region: "islay",
    regionLabel: "艾雷島",
    style: "重泥煤",
    abv: "46%",
    cask: "波本桶（非冷凝過濾）",
    hkPrice: "HK$420 - $520",
    desc: "高 PPM 泥煤卻保有極為清脆的檸檬柑橘與雲呢拿甜感，是香港性價比最高的重泥煤口糧酒之一。",
    scores: { peat: 5, fruit: 3, sherry: 1, body: 4 },
    nose: "鮮明烤檸檬皮、黑胡椒、焦油煙霧與微甜香草。",
    palate: "清脆銳利的煙燻爆發，隨後湧出濃縮咖啡、太妃糖與海鹽。",
    finish: "乾淨俐落、帶炭烤香與微微薄荷清涼。",
    serve: "純飲，或配煙燻三文魚、港式燒味都意外合拍。"
  },
  {
    id: "glendronach-15",
    name: "格蘭多納 15 年 Revival",
    en: "GlenDronach 15 Year Old",
    region: "speyside",
    regionLabel: "斯佩賽／高地",
    style: "雪莉炸彈",
    abv: "46%",
    cask: "Oloroso + PX 雪莉桶",
    hkPrice: "HK$650 - $780",
    desc: "重雪莉迷的心頭好。46% 非冷凝過濾、無焦糖調色，呈現深邃的黑朱古力、無花果與燉煮莓果氣息。",
    scores: { peat: 1, fruit: 4, sherry: 5, body: 5 },
    nose: "濃郁馬拉斯奇諾櫻桃、黑朱古力、肉桂與烘烤核桃。",
    palate: "油潤飽滿，蜂蜜烤無花果、摩卡咖啡與甜香料交織。",
    finish: "悠長溫潤，帶黑糖、甘草與成熟果乾尾韻。",
    serve: "用鬱金香杯醒酒 10 分鐘後純飲，香氣最盛。"
  },
  {
    id: "springbank-10",
    name: "雲頂 10 年",
    en: "Springbank 10 Year Old",
    region: "campbeltown",
    regionLabel: "坎貝爾鎮",
    style: "平衡複雜",
    abv: "46%",
    cask: "60% 波本桶 + 40% 雪莉桶",
    hkPrice: "HK$750 - $1,100+",
    desc: "全程酒廠自家地板發麥、2.5 次蒸餾與裝瓶。將微泥煤、海鹽、果香、雪莉甜感與獨特礦物油感融為一體。",
    scores: { peat: 3, fruit: 4, sherry: 3, body: 4 },
    nose: "青梨、海風、淡淡煙燻、麥芽餅乾與一點工業機油感（Funk）。",
    palate: "層次極豐富，麥芽甜、肉豆蔻、海鹽、淡煙燻與堅果交替浮現。",
    finish: "鹹甜平衡，微煙與麥香綿長。",
    serve: "強烈建議純飲細品，感受不同時間點的變化。"
  },
  {
    id: "kilkerran-12",
    name: "齊侯門／格蘭蓋爾 12 年",
    en: "Kilkerran 12 Year Old",
    region: "campbeltown",
    regionLabel: "坎貝爾鎮",
    style: "平衡複雜",
    abv: "46%",
    cask: "70% 波本桶 + 30% 雪莉桶",
    hkPrice: "HK$480 - $580",
    desc: "雲頂姊妹廠出品，保有迷人的坎貝爾鎮海風、奶油果香與輕煙燻，但價格親民得多，老饕公認高 CP 值神酒。",
    scores: { peat: 2, fruit: 4, sherry: 3, body: 4 },
    nose: "烤棉花糖、柑橘派、海鹽、微弱煙火與香草。",
    palate: "柑橘果香伴隨溫潤油脂感、烤堅果與輕柔白胡椒。",
    finish: "帶鹹香奶油與淡煙，非常耐喝。",
    serve: "純飲即可，極適合當作日常進階口糧。"
  },
  {
    id: "talisker-10",
    name: "泰斯卡 10 年",
    en: "Talisker 10 Year Old",
    region: "highland",
    regionLabel: "島嶼區（天空島）",
    style: "重泥煤",
    abv: "45.8%",
    cask: "美國橡木桶",
    hkPrice: "HK$340 - $420",
    desc: "「海之子」代表作。比艾雷島更著重海鹽鹹鮮與標誌性的黑胡椒辛辣感，入門海島煙燻首選。",
    scores: { peat: 4, fruit: 3, sherry: 2, body: 4 },
    nose: "海浪鹹味、生蠔殼、柑橘甜與溫暖煙燻。",
    palate: "乾果甜感迅速轉為經典黑胡椒爆發與溫潤煙霧。",
    finish: "胡椒辛辣感在喉頭久久迴盪，醒神過癮。",
    serve: "純飲、加一顆大冰球，或配海鮮生蠔。"
  },
  {
    id: "clynelish-14",
    name: "克里尼利基 14 年（小貓）",
    en: "Clynelish 14 Year Old",
    region: "highland",
    regionLabel: "高地",
    style: "清新果香",
    abv: "46%",
    cask: "波本桶為主",
    hkPrice: "HK$450 - $560",
    desc: "酒友暱稱「小貓」，以獨一無二的「蜂蠟感（Waxiness）」與明亮熱帶果蜜香氣聞名，也是 Johnnie Walker 金牌核心基酒。",
    scores: { peat: 1, fruit: 5, sherry: 2, body: 4 },
    nose: "新鮮蜂蠟、橘子花蜜、烤蘋果與淡淡海風。",
    palate: "絲滑蠟質包覆感、熱帶熟果、蜂蜜與輕柔辛香。",
    finish: "乾淨綿長，帶著微微鹹甜與柑橘皮香。",
    serve: "純飲或 Highball 均表現出色。"
  },
  {
    id: "macallan-12-sherry",
    name: "麥卡倫 12 年雪莉桶",
    en: "The Macallan 12 Sherry Oak",
    region: "speyside",
    regionLabel: "斯佩賽",
    style: "雪莉炸彈",
    abv: "40%",
    cask: "歐洲雪莉橡木桶",
    hkPrice: "HK$680 - $820",
    desc: "香港知名度最高的雪莉桶指標酒款，優雅的乾果、辛香與橡木結構，送禮或商務聚會幾乎零失誤。",
    scores: { peat: 1, fruit: 4, sherry: 5, body: 4 },
    nose: "香草、乾果、烤肉桂與熟成雪莉酒香。",
    palate: "柔順圓潤，葡萄乾、橙皮與溫暖橡木香料。",
    finish: "甜美果乾與溫和辛香收尾。",
    serve: "純飲或加一塊透明老冰。"
  },
  {
    id: "yamazaki-12",
    name: "山崎 12 年",
    en: "Yamazaki 12 Year Old",
    region: "japan",
    regionLabel: "日本",
    style: "平衡複雜",
    abv: "43%",
    cask: "美國橡木 + 雪莉 + 水楢桶",
    hkPrice: "HK$1,350 - $1,680",
    desc: "日本單一麥芽的標竿。水蜜桃、柿子果香與標誌性水楢桶檀木清香交融，細膩而富東方韻味。",
    scores: { peat: 1, fruit: 5, sherry: 3, body: 3 },
    nose: "熟成白桃、鳳梨、蜂蜜、丁香與淡淡線香。",
    palate: "椰子、蔓越莓與牛油餅乾，結構極為平衡。",
    finish: "甜薑、肉桂與優雅木香緩緩散開。",
    serve: "純飲，或以日式水割（Mizuwari）細品。"
  },
  {
    id: "nikka-ftb",
    name: "竹鶴／Nikka From The Barrel",
    en: "Nikka From The Barrel",
    region: "japan",
    regionLabel: "日本",
    style: "辛香濃郁",
    abv: "51.4%",
    cask: "多種橡木桶二次熟成",
    hkPrice: "HK$330 - $420（500ml）",
    desc: "經典方瓶設計，融合余市、宮城峽麥芽與穀物威士忌，以 51.4% 高強度裝瓶，香氣爆炸力與性價比極高。",
    scores: { peat: 2, fruit: 4, sherry: 3, body: 5 },
    nose: "花香、熟桃、烤焦糖與溫暖橡木香料。",
    palate: "飽滿有力，太妃糖、黑胡椒、熟果與一絲優雅煙燻。",
    finish: "長而溫暖，微辛帶甜。",
    serve: "純飲、加少許冰水，或做成高濃度濃厚系 Highball。"
  },
  {
    id: "kavalan-vinho",
    name: "噶瑪蘭經典獨奏 Vinho 葡萄酒桶",
    en: "Kavalan Solist Vinho Barrique",
    region: "taiwan",
    regionLabel: "台灣",
    style: "雪莉炸彈",
    abv: "約 55% - 59%（單桶）",
    cask: "STR 頂級葡萄酒桶（原桶強度）",
    hkPrice: "HK$1,150 - $1,450",
    desc: "曾獲 WWA 世界最佳單一麥芽威士忌。亞熱帶快熟加上 STR 桶工藝，釋放出極度華麗的焦糖、芒果與莓果炸彈。",
    scores: { peat: 1, fruit: 5, sherry: 5, body: 5 },
    nose: "熟芒果、香瓜、焦糖布丁、朱古力與香草。",
    palate: "極致濃郁甜美，酒體厚重如糖漿般包覆口腔。",
    finish: "悠長甜潤，帶烘烤橡木與深色果醬。",
    serve: "建議先純飲一口，再加幾滴水釋放熱帶果香。"
  },
  {
    id: "redbreast-12",
    name: "紅胸鴝 12 年",
    en: "Redbreast 12 Year Old",
    region: "ireland",
    regionLabel: "愛爾蘭",
    style: "清新果香",
    abv: "40%",
    cask: "波本桶 + Oloroso 雪莉桶",
    hkPrice: "HK$440 - $540",
    desc: "愛爾蘭單一壺式蒸餾的巔峰代表。未發芽大麥帶來的奶油餅乾質地配上雪莉堅果香，順口得令人停不下來。",
    scores: { peat: 1, fruit: 5, sherry: 4, body: 4 },
    nose: "牛油曲奇、青蘋果、烤杏仁與淡淡聖誕蛋糕香料。",
    palate: "如絲綢般滑順，奶油太妃、果乾與溫和辛香完美融合。",
    finish: "持久暖甜，毫無尖銳酒精感。",
    serve: "純飲即可，任何季節都適合。"
  },
  {
    id: "wild-turkey-rare-breed",
    name: "威雀珍稀原酒",
    en: "Wild Turkey Rare Breed",
    region: "usa",
    regionLabel: "美國",
    style: "辛香濃郁",
    abv: "58.4%",
    cask: "全新重度烘烤美國橡木桶",
    hkPrice: "HK$420 - $520",
    desc: "混合 6、8、12 年原桶強度波本，不加水稀釋。濃烈焦糖、烘烤花生、黑櫻桃與肉桂，是波本迷必收的高 CP 神作。",
    scores: { peat: 1, fruit: 3, sherry: 1, body: 5 },
    nose: "焦糖爆谷、烤堅果、橙皮、肉桂與橡木香。",
    palate: "濃烈卻不嗆喉，焦糖布丁、黑糖、烘烤香料與黑櫻桃。",
    finish: "極為溫暖，薄荷與焦糖木香綿延。",
    serve: "純飲、滴幾滴水，或加一顆大冰球慢慢化開。"
  },
  {
    id: "bruichladdich-laddie",
    name: "布萊迪經典萊迪",
    en: "Bruichladdich The Classic Laddie",
    region: "islay",
    regionLabel: "艾雷島",
    style: "清新果香",
    abv: "50%",
    cask: "波本桶與紅酒桶（100% 蘇格蘭大麥）",
    hkPrice: "HK$420 - $500",
    desc: "顛覆艾雷島印象的「無泥煤」佳作！標誌性蒂芬妮藍瓶身，50% 非冷凝過濾，展現純淨大麥糖香、花香與海風。",
    scores: { peat: 1, fruit: 5, sherry: 2, body: 4 },
    nose: "大麥糖、野生薄荷、青蘋果、白花與淡淡海鹽。",
    palate: "清甜紮實，熟梨、蜂蜜與輕柔橡木香草。",
    finish: "清爽潔淨，帶微微鹹甜與柑橘回甘。",
    serve: "純飲或加一點水；夏天配蘇打水做 Highball 極佳。"
  }
];

export const GLOSSARY = [
  {
    term: "Single Malt（單一麥芽）",
    def: "100% 由「同一間蒸餾廠」使用發芽大麥、以銅壺蒸餾器生產的威士忌（可由該廠不同年份與桶型調和，非指單一木桶）。"
  },
  {
    term: "Single Cask（單桶）",
    def: "完全取自「同一個橡木桶」裝瓶，通常只有 200-600 支，每桶風味獨一無二，瓶身常標示桶號（Cask No.）與瓶號。"
  },
  {
    term: "Cask Strength / CS（原桶強度）",
    def: "裝瓶前不加水稀釋，保留出桶時的原始酒精度（常見 52% - 63%），風味最濃縮，飲用時可按個人喜好滴水調整。"
  },
  {
    term: "NCF（Non-Chill Filtered 非冷凝過濾）",
    def: "不經低溫過濾油脂與酯類，保留更飽滿的酒體與香氣；加冰或天冷時可能出現輕微霧狀（屬正常天然現象）。"
  },
  {
    term: "Natural Colour（天然原色）",
    def: "不添加 E150a 焦糖色素調色，酒色完全來自橡木桶自然浸染。"
  },
  {
    term: "OB vs IB（原廠裝瓶 vs 獨立裝瓶廠）",
    def: "OB（Official Bottling）是酒廠官方出品，風格穩定；IB（Independent Bottler，如 Signatory、Gordon & MacPhail、Cadenhead's）向酒廠買桶自行熟成裝瓶，常能喝到意想不到的驚喜單桶。"
  },
  {
    term: "PPM（泥煤酚值）",
    def: "衡量大麥烘烤時吸收泥煤煙燻程度的指標（Parts Per Million）。一般而言：微泥煤 10-20 PPM、中重泥煤 35-55 PPM（如 Ardbeg/Laphroaig）、超重泥煤可達 100+ PPM（Octomore）。"
  },
  {
    term: "Angel's Share（天使分享）",
    def: "威士忌在木桶熟成期間因蒸發而自然減少的酒液。蘇格蘭每年約蒸發 2%，台灣與香港等高溫濕熱地區可達 8% - 12%。"
  },
  {
    term: "First-fill vs Refill（初次桶 vs 再次桶）",
    def: "First-fill 指該雪莉或波本桶「第一次」用來熟成蘇格蘭威士忌，桶味濃烈；Refill 則已用過一次以上，木桶影響較柔和，更適合長年份熟成並保留酒廠原味。"
  },
  {
    term: "NAS（No Age Statement 無年份標示）",
    def: "瓶身沒有標示熟成幾年，讓調酒師可自由混合不同年份原酒以維持穩定風味或特定主題（並非代表酒質差，例如 Ardbeg Uigeadail 即為神級 NAS）。"
  }
];

export const HK_GUIDE = [
  {
    title: "香港烈酒稅新制（2024 年 10 月起生效）",
    badge: "慳稅必知",
    points: [
      "酒精濃度高於 30% 的烈酒，進口價 HK$200 或以下部分維持 100% 稅率。",
      "進口價高於 HK$200 的部分，稅率由 100% 大幅下調至 10%！",
      "實質影響：入門口糧酒降幅有限，但中高價位威士忌（HK$600 以上、高年份單桶、拍賣酒）稅負大減，令香港成為亞洲極具吸引力的威士忌交流樞紐。"
    ]
  },
  {
    title: "香港潮濕高溫下的藏酒與開瓶貼士",
    badge: "保存心法",
    points: [
      "必須「直立」存放：威士忌酒精度高，平放會腐蝕天然軟木塞導致漏酒或木塞味（與紅酒完全相反）。",
      "避開陽光直射與冷氣出風口溫差：放進陰涼櫃內即可，無需特別買紅酒櫃低溫冷藏。",
      "開瓶後水位低於 1/3 時：氧化速度會加快（尤其泥煤香氣會漸淡），建議換裝至 200ml 乾淨小樣品瓶，或約酒友盡快分享完！"
    ]
  },
  {
    title: "香港威士忌品飲場景速覽",
    badge: "香港飲酒文化",
    points: [
      "老饕藏酒酒吧（中環 / 灣仔 / 銅鑼灣一帶）：主打罕見 IB 單桶、老裝瓶與專業單杯品飲（20ml / 30ml），去前可先跟 Bartender 說你的風味偏好與預算。",
      "日式威士忌與 Highball 吧：講究手鑿透明冰球、超強氣泡水與精準比例，特別適合香港悶熱夜晚由清爽一路喝到濃郁。",
      "威士忌展與品酒會：香港每年都有 Whisky Live / Malt Masters 等大型酒展，花一張門票就能一次試幾十款酒，是建立自己風味地圖最快的方法。"
    ]
  },
  {
    title: "給香港酒友的 3 個品飲小習慣",
    badge: "品飲儀式",
    points: [
      "準備一隻 Glencairn 聞香杯：鬱金香收口能集中香氣，比闊口威士忌杯更能喝出花果與雪莉細節。",
      "先聞後飲、小口潤舌：第一口先讓口腔適應酒精，第二口才真正開始感受風味層次。",
      "隨手記下 3 個關鍵詞：不用寫華麗酒評，只要記低「最明顯的香氣、鍾唔鍾意、值唔值回購」，半年後你就會非常清楚自己的口味。"
    ]
  }
];
