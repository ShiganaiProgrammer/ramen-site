const ramenShops = [
  {
    id: 1,
    name: "ラーメン二郎名古屋大曽根店",
    station: "大曽根駅",
    types: ["二郎系"],
    description: "本家二郎の系譜。圧倒的なボリュームとカスタマイズ可能な無料トッピングが魅力。",
    price: "",
    hours: "",
    url: "https://tabelog.com/aichi/A2301/A230110/23094216/",
    image: "images/大曽根二郎.jpg"
  },
  {
    id: 2,
    name: "ラーメン大",
    station: "伏見駅",
    types: ["二郎系"],
    description: "二郎系の雄。もやしと背脂たっぷりのジャンクな一杯。",
    price: "",
    hours: "",
    url: "https://tabelog.com/aichi/A2301/A230102/23036662/",
    image: "images/ラーメン大.jpg"
  },
  {
    id: 3,
    name: "ラーメンエボシ",
    station: "鶴舞駅",
    types: ["二郎系"],
    description: "鶴舞で人気の二郎系ラーメン。",
    price: "",
    hours: "",
    url: "https://tabelog.com/aichi/A2301/A230105/23075618/",
    image: "images/エボシ.jpg"
  },
  {
    id: 4,
    name: "ラーメン",
    station: "JR八田駅",
    types: ["二郎系"],
    description: "JR八田駅近くの二郎系。隠れた名店。",
    price: "",
    hours: "",
    url: "https://tabelog.com/aichi/A2301/A230113/23084564/",
    image: "images/店名.jpg"
  },
  {
    id: 5,
    name: "小麦と焼きあご すぐれ",
    station: "新瑞橋駅",
    types: ["白湯", "豚骨", "魚介"],
    description: "焼きあごの風味と豚骨のコクが融合。チャーシュー丼も必食。焼あご豚骨黒香味麺が看板メニュー。",
    price: "",
    hours: "",
    url: "https://tabelog.com/aichi/A2301/A230112/23077086/",
    image: "images/すぐれ.jpg"
  },
  {
    id: 6,
    name: "一陽軒",
    station: "塩釜口駅",
    types: ["好来系", "豚骨"],
    description: "好来系のあっさり豚骨。特上豚骨は澄んだスープが絶品。",
    price: "",
    hours: "",
    url: "https://tabelog.com/aichi/A2301/A230111/23051861/",
    image: "images/一陽軒.jpg"
  },
  {
    id: 7,
    name: "えびそば 緋彩",
    station: "堀田駅",
    types: ["塩", "醤油", "白湯"],
    description: "えびの風味豊かなスープが自慢。淡麗も濃厚も選べる二刀流。塩・醤油ともに絶品。",
    price: "",
    hours: "",
    url: "https://tabelog.com/aichi/A2301/A230112/23072604/",
    image: "images/緋彩淡麗.jpg",
    images: ["images/緋彩淡麗.jpg", "images/緋彩濃厚塩.jpg"]
  },
  {
    id: 8,
    name: "らぁ麺や 汐そば雫",
    station: "堀田駅",
    types: ["塩"],
    description: "昼限定のあっさり塩そば。あじ玉汐そばが人気。瑞穂運動場西駅からも徒歩圏。",
    price: "",
    hours: "昼のみ",
    url: "https://tabelog.com/aichi/A2301/A230112/23050560/",
    image: "images/雫.jpg"
  },
  {
    id: 9,
    name: "かざみどり",
    station: "上前津駅",
    types: ["鶏白湯", "塩"],
    description: "鶏白湯の濃厚塩ラーメン。こってり派に捧ぐ一杯。",
    price: "",
    hours: "",
    url: "https://tabelog.com/aichi/A2301/A230105/23072095/",
    image: "images/かざみどり.jpg"
  },
  {
    id: 10,
    name: "宍道湖しじみ中華蕎麦 尊",
    station: "桜山駅",
    types: ["塩"],
    description: "宍道湖のしじみ出汁が効いた塩つけ麺。旨味が凝縮された一杯。",
    price: "",
    hours: "昼のみ？",
    url: "https://tabelog.com/aichi/A2301/A230108/23085947/",
    image: "images/尊.jpg"
  },
  {
    id: 11,
    name: "ラーメン荒畑",
    station: "荒畑駅",
    types: ["ちゃん系", "醤油"],
    description: "ちゃん系醤油ラーメン。懐かしくも新しい味わい。",
    price: "",
    hours: "",
    url: "https://tabelog.com/aichi/A2301/A230108/23089594/",
    image: "images/荒畑.jpg"
  },
  {
    id: 12,
    name: "幸先坂",
    station: "鶴舞駅",
    types: ["醤油"],
    description: "はまぐり出汁の醤油らぁめん。あっさり上品な一杯。",
    price: "",
    hours: "",
    url: "https://tabelog.com/aichi/A2301/A230105/23071035/",
    image: "images/幸先坂.jpg"
  },
  {
    id: 13,
    name: "人生餃子",
    station: "六番町駅",
    types: ["皿台湾"],
    description: "皿台湾が名物。餃子とのセットが黄金コンビ。",
    price: "",
    hours: "",
    url: "https://tabelog.com/aichi/A2301/A230112/23002622/",
    image: "images/人生餃子.jpg"
  },
  {
    id: 14,
    name: "好陽軒",
    station: "桜山駅",
    types: ["鶏ガラ", "好来系"],
    description: "鶏ガラベースの好来系あっさりラーメン。昼限定。",
    price: "",
    hours: "昼のみ",
    url: "https://tabelog.com/aichi/A2301/A230108/23000417/",
    image: "images/好陽軒.jpg"
  },
  {
    id: 16,
    name: "桐麺",
    station: "金山駅",
    types: ["魚介"],
    description: "魚介系のこってりつけ麺。金山で行列のできる名店。",
    price: "",
    hours: "",
    url: "https://tabelog.com/aichi/A2301/A230105/23094093/",
    image: "images/桐麺.jpg"
  },

];
