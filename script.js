const islands = [
  {
    id: "female_ensemble",
    name: "少女群像島",
    subtitle: "Otome, Shoujo & Ensemble",
    description: "聚焦角色羈絆、群像互動、音樂角色企劃與女性向／青春情感氛圍的島嶼。",
    color: 0xd6a86f
  },
  {
    id: "fantasy_magic",
    name: "異世界羈絆島",
    subtitle: "Magic & Isekai",
    description: "魔法、騎士、異世界旅途與非日常相遇，在奇幻世界觀中看見夥伴羈絆。",
    color: 0x8eaf91
  },
  {
    id: "yokai_folklore",
    name: "怪談物語島",
    subtitle: "Yokai & Folklore",
    description: "人妖相遇、怪異傳說與和風靈異物語，在溫柔或詭譎中展開的故事。",
    color: 0x7da39b
  },
  {
    id: "dark_mystery",
    name: "暗黑懸疑島",
    subtitle: "Dark, Mystery & Concept",
    description: "謎題、代價、命運與深沉美學，越咀嚼越有後勁的作品與企劃。",
    color: 0x9387a9
  },
  {
    id: "action_adventure",
    name: "熱血冒險戰鬥島",
    subtitle: "Action, Sports & Adventure",
    description: "賽場拼搏、超能力戰鬥、冒險與智略交鋒，節奏明快又充滿能量。",
    color: 0xd68c78
  },
  {
    id: "slice_of_life",
    name: "日常療癒休閒島",
    subtitle: "Slice of Life & Cozy",
    description: "步調舒緩、沒有沉重主線壓力，看完心靈被安撫治癒的休閒動畫與漫畫。",
    color: 0x9bb9c5
  },
  {
    id: "childhood_tv",
    name: "童年回憶島",
    subtitle: "Childhood TV Memories",
    description: "小時候放學回家開電視配飯看的經典回憶，熱鬧又充滿生活感。",
    color: 0xe39d6b
  },
  {
    id: "popular_classic",
    name: "殿堂熱門話題島",
    subtitle: "Popular & Iconic",
    description: "高知名度、話題度或經典代表性兼具的焦點作，星耀中央的地標島嶼。",
    color: 0xe4c578
  }
];

const DECADE_ORDER = ["1990s", "2000s", "2010s", "2020s"];
const DECADE_LABELS = {
  "1990s": "1990年代",
  "2000s": "2000年代",
  "2010s": "2010年代",
  "2020s": "2020年代"
};

const GENRE_TAG_ORDER = ["搞笑", "運動", "療癒", "少年", "BL", "戀愛"];

function getWorkLinks(work) {
  const kw = encodeURIComponent(work.searchKeyword || work.title.replace(/[《》]/g, ""));
  return {
    bahaUrl: work.bahaUrl || `https://acg.gamer.com.tw/search.php?kw=${kw}`,
    officialUrl: work.officialUrl || `https://www.google.com/search?q=${kw}+公式サイト`
  };
}

const works = [
  {
    id: "a3",
    title: "《A3!》",
    islands: ["female_ensemble"],
    media: ["女性向遊戲", "2.5D舞台", "動畫"],
    tags: ["療癒"],
    decade: "2010s",
    synopsis: "負債累累、團員只剩一人的老舊劇團「MANKAI 劇團」，在總監督的帶領下重新招募春、夏、秋、冬四組新生代演員，從零開始排練並登上公演舞台的青春育成故事。",
    note: "手遊主線與劇中劇設定細膩，MANKAI STAGE 舞台劇與宿舍日常互動都很有感染力。",
    officialUrl: "https://www.a3-liber.jp/"
  },
  {
    id: "colosoni",
    title: "《東京カラーソニック!!》",
    islands: ["female_ensemble"],
    media: ["音樂／角色企劃"],
    tags: ["療癒"],
    decade: "2020s",
    synopsis: "以娛樂藝術學院為舞台，「作曲家」與「歌手」組成雙人搭檔，為了年度音樂對決創作原創歌曲、磨合性格差異並追逐音樂夢想的企劃。",
    note: "以原創歌曲與故事推進角色成長，每組搭檔的曲風與關係張力都很有記憶點。",
    officialUrl: "https://sprout-pj.jp/tcs/"
  },
  {
    id: "trip18",
    title: "《18TRIP》",
    islands: ["female_ensemble"],
    media: ["女性向遊戲"],
    tags: ["療癒"],
    decade: "2020s",
    synopsis: "以近未來的觀光都市「HAMA 18區」為舞台，玩家與各區區長攜手振興觀光產業，在款待旅客的過程中展開溫暖群像故事。",
    note: "結合旅行觀光氛圍與輕鬆日常陪伴感，美術與音樂風格都非常清新。",
    officialUrl: "https://18trip.jp/"
  },
  {
    id: "mahoyaku",
    title: "《魔法使的約定》",
    islands: ["fantasy_magic", "female_ensemble"],
    media: ["女性向遊戲", "2.5D舞台", "動畫"],
    tags: ["療癒"],
    decade: "2010s",
    synopsis: "被召喚到「賢者的魔法使」與人類共存的異世界，帶領來自五個不同國度、背負各自傷痕與驕傲的二十一位魔法使，對抗每年襲來的巨大災厄。",
    note: "世界觀與心理描寫細膩，舞台劇版在奇幻氛圍與群像站位表現上也很出色。",
    officialUrl: "https://mahoyaku.com/"
  },
  {
    id: "fragaria",
    title: "《フラガリアメモリーズ》",
    islands: ["fantasy_magic", "female_ensemble"],
    media: ["音樂／角色企劃"],
    tags: ["療癒"],
    decade: "2020s",
    synopsis: "在面臨「SEEDS」威脅的奇幻世界中，分別效忠於不同主君的騎士們挺身而出，圍繞忠誠、誓約與夥伴羈絆展開的跨媒體角色企劃。",
    note: "融合騎士奇幻設定與原創樂曲、視覺企劃，角色群像魅力鮮明。",
    officialUrl: "https://fragariamemories.sanrio.co.jp/"
  },
  {
    id: "natsume",
    title: "《夏目友人帳》",
    islands: ["yokai_folklore", "slice_of_life"],
    media: ["動畫", "漫畫"],
    tags: ["療癒"],
    decade: "2000s",
    synopsis: "從小能看見妖怪的少年夏目貴志，在繼承外祖母玲子的遺物「友人帳」後，與保鑣貓咪老師一起將名字歸還給妖怪，並逐步學會向人類與妖怪敞開心扉。",
    note: "同時具備妖怪奇幻色彩與溫柔治癒感，是隨時重看都能被安撫的代表作。",
    officialUrl: "https://www.natsume-anime.jp/"
  },
  {
    id: "yokai_sensei",
    title: "《妖怪學校的菜鳥老師》",
    islands: ["yokai_folklore"],
    media: ["動畫", "漫畫"],
    tags: ["搞笑"],
    decade: "2010s",
    synopsis: "膽小愛哭的人類新人老師安倍晴明，陰錯陽差進入全校都是妖怪的「百鬼學園」擔任班導，與一群愛鬧又善良的妖怪學生展開雞飛狗跳的校園生活。",
    note: "妖怪校園設定搭配節奏明快的笑點與暖心日常，輕鬆好看。",
    officialUrl: "https://youkaigakkou.com/"
  },
  {
    id: "kakuriyo",
    title: "《妖怪旅館營業中》",
    islands: ["yokai_folklore", "slice_of_life"],
    media: ["動畫", "漫畫"],
    tags: ["療癒"],
    decade: "2010s",
    synopsis: "看得見妖怪的女大學生津場木葵，被抓到隱世的老字號旅館「天神屋」抵債，決定靠著拿手料理在旅館內開設小餐館，用美食收服妖怪們的心。",
    note: "和風妖怪奇幻結合暖心料理日常，步調溫和又療癒。",
    officialUrl: "https://promo.kadokawa.co.jp/lbunko/special/kakuriyonoyadomeshi/"
  },
  {
    id: "hanako",
    title: "《地縛少年花子君》",
    islands: ["yokai_folklore", "dark_mystery"],
    media: ["動畫", "漫畫"],
    tags: ["搞笑", "戀愛"],
    decade: "2010s",
    synopsis: "海鷗學園流傳著七大不可思議傳說，少女八尋寧寧在舊校舍女廁召喚出怪異「花子君」，從此捲入一連串連接此岸與彼岸的怪異事件。",
    note: "畫風華麗獨特，在俏皮校園日常之下藏著神祕又帶點哀傷的怪異懸疑主線。",
    officialUrl: "https://hanakokun.com/"
  },
  {
    id: "noble_vacation",
    title: "《優雅貴族的休假指南》",
    islands: ["fantasy_magic", "slice_of_life"],
    media: ["動畫", "輕小說"],
    tags: ["療癒"],
    decade: "2010s",
    synopsis: "原本在奇幻世界擔任宰相的青年利瑟爾，某天突然穿越到另一個異世界，他毫不慌張，反而把這趟意外當成「長期休假」，拉著頂尖冒險者悠閒體驗異世界生活。",
    note: "把劍與魔法的世界過成慢活度假日常，完全沒有沉重壓力的治癒佳作。",
    officialUrl: "https://odayakakizoku-pr.com/"
  },
  {
    id: "shepherd_house",
    title: "《牧羊人之家·飯店》",
    islands: ["fantasy_magic"],
    media: ["漫畫"],
    tags: ["療癒"],
    decade: "2020s",
    synopsis: "在充滿奇幻氛圍的旅店與居所之中，描寫前來停靠的旅人與店主之間細膩溫暖的日常故事。",
    note: "世界觀靜謐有韻味，適合喜歡奇幻設定與旅途物語的讀者。",
    officialUrl: "https://ultra.shueisha.co.jp/manga/5396/"
  },
  {
    id: "toxicaholic",
    title: "《TOXIC-A-HOLIC》",
    islands: ["female_ensemble"],
    media: ["音樂／角色企劃"],
    tags: [],
    decade: "2020s",
    synopsis: "圍繞「毒」與人性執念展開的原創跨媒體企劃，透過音樂、視覺與線索逐步揭開角色背後的秘密與世界全貌。",
    note: "概念鮮明、帶有危險又迷人的角色氣質，音樂與視覺企劃極具風格。",
    officialUrl: "https://www.toxicaholic.com/"
  },
  {
    id: "strangeeden",
    title: "《STRANGE EDEN》",
    islands: ["female_ensemble", "dark_mystery"],
    media: ["音樂／角色企劃"],
    tags: [],
    decade: "2020s",
    synopsis: "以奇異樂園與神秘世界觀為舞台的原創企劃，在獨特的美學與角色關係中構築出耐人尋味的故事。",
    note: "具備強烈的概念風格與非日常氛圍。",
    officialUrl: "https://miitsu.city/"
  },
  {
    id: "trump",
    title: "《TRUMP》系列",
    islands: ["dark_mystery"],
    media: ["2.5D舞台", "動畫"],
    tags: [],
    decade: "2000s",
    synopsis: "末滿健一打造的經典哥德式吸血鬼世界觀舞台系列，圍繞傳說中擁有永生之力的始祖「TRUMP」，描寫跨越世代的宿命、孤獨與愛恨。",
    note: "舞台劇戲劇張力極強，世界觀龐大且後勁十足。",
    officialUrl: "https://trump10th.jp/index.html"
  },
  {
    id: "jigokuraku",
    title: "《地獄樂》",
    islands: ["dark_mystery", "action_adventure"],
    media: ["動畫", "漫畫"],
    tags: ["少年"],
    decade: "2010s",
    synopsis: "江戶時代最強忍者「畫眉丸」為了與妻子重逢，與死刑執行人山田淺右衛門佐切一同前往神秘仙境島嶼尋找不老仙藥，在詭譎怪物與死囚廝殺中求生。",
    note: "兼具獵奇神秘島嶼氛圍與高張力忍者戰鬥，角色內心轉變刻畫深刻。",
    officialUrl: "https://www.jigokuraku.com/"
  },
  {
    id: "kuroshitsuji",
    title: "《黑執事》",
    islands: ["dark_mystery", "popular_classic"],
    media: ["動畫", "漫畫"],
    tags: ["少年"],
    decade: "2000s",
    synopsis: "19 世紀維多利亞時代的英國，年幼的凡多姆海伍家當主謝爾與惡魔執事賽巴斯蒂安訂下靈魂契約，一邊經營玩具公司、一邊在暗處解決女王交付的懸疑案件。",
    note: "古典哥德美學、主僕契約張力與單元懸疑事件完美融合的長青代表作。",
    officialUrl: "https://portal.kuroshitsuji.tv/"
  },
  {
    id: "xxxholic",
    title: "《xxxHOLiC》",
    islands: ["dark_mystery", "yokai_folklore"],
    media: ["漫畫", "動畫"],
    tags: ["少年"],
    decade: "2000s",
    synopsis: "擁有吸引妖魔體質的高中生四月一日君尋，誤闖能夠實現任何願望的神秘店鋪，成為店主壹原侑子的助手，見證無數人為願望付出「對等代價」的怪奇故事。",
    note: "CLAMP 經典之作，台詞充滿哲思，怪異氛圍與人生寓言餘韻極深。",
    officialUrl: "https://sp.clamp-fans.com/ja/xxxholic/"
  },
  {
    id: "kaiki",
    title: "《怪島奇談》",
    islands: ["dark_mystery"],
    media: ["漫畫", "臺灣"],
    tags: [],
    decade: "2020s",
    synopsis: "圍繞孤島奇談與不可思議怪異現象展開的懸疑故事，在層層謎團中揭開隱藏在島嶼背後的真相。",
    note: "臺灣原創作品，神秘感與奇談氛圍濃厚，適合喜歡推理與怪異題材的讀者。",
    officialUrl: "https://www.creative-comic.tw/zh/book/504/content"
  },
  {
    id: "shadows_house",
    title: "《影宅》",
    islands: ["dark_mystery"],
    media: ["動畫", "漫畫"],
    tags: [],
    decade: "2010s",
    synopsis: "在沒有臉孔的「影子一族」居住的巨大洋館裡，每位影子貴族都配有一名負責當作「臉孔」的活人偶，隨著層層儀式與規則展開，洋館背後的真相逐漸浮現。",
    note: "表面優雅華麗、內裡步步驚心的莊園推理劇，伏筆回收極為精彩。",
    officialUrl: "https://shadowshouse-anime.com/1st/"
  },
  {
    id: "conan",
    title: "《名偵探柯南》",
    islands: ["childhood_tv", "popular_classic"],
    media: ["動畫", "漫畫"],
    tags: ["少年"],
    decade: "1990s",
    synopsis: "高中生偵探工藤新一被神秘組織灌下毒藥而身體縮小，化名江戶川柯南寄住在毛利偵探事務所，一邊破解無數密室與案件、一邊追查黑衣組織真相。",
    note: "橫跨數十年的國民級推理作品，也是放學看電視的經典回憶。",
    officialUrl: "https://www.conan-portal.com/#newsContent"
  },
  {
    id: "haikyu",
    title: "《排球少年!!》",
    islands: ["action_adventure", "popular_classic"],
    media: ["動畫", "漫畫"],
    tags: ["運動", "少年"],
    decade: "2010s",
    synopsis: "憧憬「小巨人」的少年日向翔陽加入烏野高中排球社，與天才二傳手影山飛雄從針鋒相對到成為最強搭檔，與隊友們一起衝擊全國大賽。",
    note: "團隊默契與角色成長刻畫真摯，每一次接球與得分都讓人跟著心跳加速。",
    officialUrl: "https://haikyu.jp/"
  },
  {
    id: "kuroko_basketball",
    title: "《影子籃球員》",
    islands: ["action_adventure"],
    media: ["動畫", "漫畫"],
    tags: ["運動", "少年"],
    decade: "2000s",
    synopsis: "帝光中學籃球隊曾有被稱為「奇蹟世代」的五位天才選手，以及被譽為夢幻第六人的黑子哲也；升上高中後，黑子與從美國歸來的火神大我攜手挑戰昔日隊友，朝全國制霸邁進。",
    note: "球風與技能設定充滿戲劇張力，搭檔成長與比賽對決節奏明快。",
    officialUrl: "http://www.kurobas.com/"
  },
  {
    id: "boukyaku",
    title: "《失憶投捕》",
    islands: ["action_adventure"],
    media: ["動畫", "漫畫"],
    tags: ["運動", "少年", "搞笑"],
    decade: "2010s",
    synopsis: "初中棒球界聞風喪膽的天才投捕搭檔，因捕手要圭意外失憶變成只會講冷笑話的門外漢，兩人進入沒有棒球社的都立高中重新集結夥伴、重返球場。",
    note: "前段爆笑無厘頭、後面熱血到讓人落淚，動畫與 2.5D 舞台劇表現都很亮眼。",
    officialUrl: "https://boukyaku-battery.com/"
  },
  {
    id: "tourabu",
    title: "《刀劍亂舞》",
    islands: ["yokai_folklore", "female_ensemble"],
    media: ["女性向遊戲", "2.5D舞台", "動畫"],
    tags: ["療癒"],
    decade: "2010s",
    synopsis: "審神者喚醒沉睡在名刀中的付喪神「刀劍男士」，穿梭於各個歷史時代，阻止企圖竄改歷史的「歷史修正主義者」，守護原本的歷史軌跡。",
    note: "橫跨遊戲、動畫、舞台劇與音樂劇的龐大宇宙，既有刀劍交鋒的熱血也有本丸日常溫度。",
    officialUrl: "https://www.toukenranbu.jp/"
  },
  {
    id: "nihon_sangoku",
    title: "《日本三國》",
    islands: ["action_adventure"],
    media: ["漫畫", "動畫"],
    tags: ["少年"],
    decade: "2020s",
    synopsis: "文明崩壞後的近未來日本分裂為三大勢力，博學多聞的青年三角青輝憑藉知識、口才與戰略眼光，在亂世之中展開統一日本的智略征途。",
    note: "以文官智略與大局推演為核心的歷史群像劇，格局宏大、節奏緊湊。",
    officialUrl: "https://www.nipponsangoku.com/"
  },
  {
    id: "railgun",
    title: "《科學超電磁砲》",
    islands: ["action_adventure", "popular_classic"],
    media: ["動畫", "漫畫"],
    tags: ["少年"],
    decade: "2000s",
    synopsis: "在人口八成為學生的「學園都市」中，七名最強超能力者之一的御坂美琴與夥伴白井黑子等人，守護學園都市和平並面對暗部實驗陰謀的故事。",
    note: "超能力戰鬥分鏡爽快，御坂美琴與好友們的日常互動也非常有魅力。",
    officialUrl: "https://toaru-project.com/"
  },
  {
    id: "toaru_index",
    title: "《魔法禁書目錄》",
    islands: ["action_adventure", "popular_classic"],
    media: ["動畫", "漫畫", "輕小說"],
    tags: ["少年"],
    decade: "2000s",
    synopsis: "在超能力開發盛行的「學園都市」中，擁有「幻想殺手」能力、看似不幸的高中生上條當麻，某天遇見了腦中記有十萬三千本魔導書的少女茵蒂克絲，從此捲入科學與魔法交錯的奇妙事件之中。",
    note: "同時涵蓋科學超能力與魔法世界觀，上條當麻與茵蒂克絲、御坂美琴等人的互動也充滿歡樂與熱血。",
    officialUrl: "https://toaru-project.com/"
  },
  {
    id: "iruma",
    title: "《入間同學入魔了》",
    islands: ["action_adventure", "fantasy_magic"],
    media: ["動畫", "漫畫"],
    tags: ["搞笑", "少年"],
    decade: "2010s",
    synopsis: "無法拒絕別人請求的人類少年鈴木入間，被父母賣給大惡魔薩利班當孫子，就讀惡魔學校「巴比魯斯」，在隱藏人類身份的同時意外成為全校焦點。",
    note: "既有王道成長與同伴羈絆，也充滿歡樂魔界校園日常，正能量滿滿。",
    officialUrl: "https://www.nhk-character.com/chara/iruma/1st"
  },
  {
    id: "mashle",
    title: "《肌肉魔法使》",
    islands: ["action_adventure"],
    media: ["動畫", "漫畫"],
    tags: ["搞笑", "少年"],
    decade: "2020s",
    synopsis: "在人人都能使用魔法的世界裡，完全不會魔法的少年馬修靠著每日鍛鍊出的極限肌肉，進入魔法學校並用物理力量粉碎一切魔法規則。",
    note: "一本正經胡說八道的爆笑熱血喜劇，輕鬆又舒壓。",
    officialUrl: "https://mashle.pw/"
  },
  {
    id: "ansatsu",
    title: "《暗殺教室》",
    islands: ["action_adventure", "popular_classic"],
    media: ["動畫", "漫畫"],
    tags: ["少年"],
    decade: "2010s",
    synopsis: "炸毀七成月球的超生物「殺老師」主動要求擔任椚丘中學 3 年 E 班的班導，政府委託學生們在畢業前暗殺他，而殺老師卻在暗殺日常中教會他們人生最重要的課。",
    note: "歡樂暗殺日常與青春成長並重，結局後勁極強。",
    officialUrl: "https://www.ansatsu-anime.com/"
  },
  {
    id: "hikaru",
    title: "《棋靈王》",
    islands: ["childhood_tv"],
    media: ["漫畫", "動畫"],
    tags: ["少年"],
    decade: "1990s",
    synopsis: "小學六年級的進藤光在爺爺家閣樓發現古老棋盤，附身於其中的平安時代天才棋士藤原佐為引領他踏入圍棋世界，與宿敵塔矢亮一同追尋「神之一手」。",
    note: "小時候在電視上看著跟著熱血沸騰的時代經典，情感刻畫真摯動人。",
    officialUrl: "https://pierrot.jp/hikaru20th/"
  },
  {
    id: "tenipuri",
    title: "《網球王子》",
    islands: ["action_adventure", "childhood_tv"],
    media: ["漫畫", "動畫", "2.5D舞台"],
    tags: ["運動", "少年"],
    decade: "1990s",
    synopsis: "網球天才少年越前龍馬進入青春學園國中部網球社，與個性鮮明的學長們並肩作戰，一路迎戰各校強敵並挺進全國大賽。",
    note: "角色魅力極強，同時也是 2.5D 音樂劇《網球王子》風潮的開山代表作。",
    officialUrl: "https://tenipuri.jp/"
  },
  {
    id: "sekaiichi",
    title: "《世界一初戀》",
    islands: ["female_ensemble"],
    media: ["漫畫", "動畫"],
    tags: ["BL", "戀愛", "搞笑"],
    decade: "2000s",
    synopsis: "不願靠家族關係而轉職到丸川書店少女漫畫編輯部的小野寺律，竟發現強勢總編高野政宗正是自己高中時的初戀對象，職場奮鬥與戀愛心動同時展開。",
    note: "將編輯部截稿日常與細膩的情感糾結結合得相當自然。",
    officialUrl: "https://sekai-ichi.jp/"
  },
  {
    id: "sasamiya",
    title: "《佐佐木與宮野》",
    islands: ["female_ensemble"],
    media: ["漫畫", "動畫"],
    tags: ["BL", "戀愛", "療癒"],
    decade: "2010s",
    synopsis: "因女孩子氣長相而自卑的腐男子宮野，與有點不良氣質卻溫柔體貼的學長佐佐木，從借漫畫與聊天開始，在日常互動中慢慢確認彼此心意的青春故事。",
    note: "節奏溫柔、氣氛純粹，充滿讓人會心一笑的校園微甜日常。",
    officialUrl: "https://sasamiya.com/1st/"
  },
  {
    id: "horimiya",
    title: "《堀與宮村》",
    islands: ["female_ensemble"],
    media: ["漫畫", "動畫"],
    tags: ["戀愛", "搞笑", "療癒"],
    decade: "2010s",
    synopsis: "在學校光鮮亮麗、回家卻樸素顧家的堀京子，與在學校陰沉不起眼、私下卻打滿耳洞與刺青的宮村伊澄，因偶然發現彼此秘密而走近的青春群像。",
    note: "沒有狗血誤會，只有真實又可愛的高中好友日常與心動瞬間。",
    officialUrl: "https://horimiya-anime.com/"
  },
  {
    id: "ouran",
    title: "《櫻蘭高校男公關部》",
    islands: ["female_ensemble"],
    media: ["漫畫", "動畫"],
    tags: ["搞笑", "戀愛"],
    decade: "2000s",
    synopsis: "平民特待生藤岡治斐誤闖貴族學校「男公關部」並打碎天價花瓶，只好女扮男裝成為男公關還債，與個性浮誇卻善良的社員們度過爆笑又溫暖的每一天。",
    note: "喜劇節奏流暢、每集都能讓人開心大笑的經典校園作品。",
    officialUrl: "https://www.vap.co.jp/host/"
  },
  {
    id: "aimai",
    title: "《相合之物》",
    islands: ["slice_of_life"],
    media: ["漫畫", "動畫"],
    tags: ["療癒"],
    decade: "2010s",
    synopsis: "追尋音樂夢受挫的青年納野和回到京都老家和菓子店「綠松」，卻被託付照顧店主收養的少女一果，兩人在和菓子香氣與四季更迭中建立起如家人般的羈絆。",
    note: "京都街景、和菓子與細膩的人情味交織，溫潤治癒。",
    officialUrl: "https://deaimon.jp/"
  },
  {
    id: "goumon_baito",
    title: "《打工仔的拷問日常》",
    islands: ["slice_of_life"],
    media: ["漫畫", "動畫"],
    tags: ["搞笑", "療癒"],
    decade: "2020s",
    synopsis: "在合法「拷問公司」打工的青年們，把原本聽起來很可怕的工作當成普通兼職，同事之間聊午餐、聊日常的輕鬆反差喜劇。",
    note: "反差感十足，氣氛意外地和平又好笑，沒有主線壓力、非常適合放空閱讀。",
    officialUrl: "https://goumonbaitokun.com/"
  },
  {
    id: "spy_family",
    title: "《間諜家家酒》",
    islands: ["popular_classic"],
    media: ["動畫", "漫畫"],
    tags: ["搞笑", "少年"],
    decade: "2010s",
    synopsis: "頂尖間諜「黃昏」為執行任務與殺手約兒、超能力少女安妮亞組成臨時家庭，三人各自隱瞞真實身份卻在相處中產生真摯親情。",
    note: "兼具輕鬆家庭笑料與動作場面，是近年最具代表性的話題作品。",
    officialUrl: "https://spy-family.net/"
  },
  {
    id: "frieren",
    title: "《葬送的芙莉蓮》",
    islands: ["fantasy_magic", "popular_classic"],
    media: ["動畫", "漫畫"],
    tags: ["療癒", "少年"],
    decade: "2020s",
    synopsis: "打倒魔王後的勇者一行人各自踏上歸途，長壽的精靈魔法使芙莉蓮在勇者欣梅爾離世後，帶著新夥伴重新踏上旅途，體會人類短暫生命中的情感重量。",
    note: "魔法奇幻世界觀與細膩情感並重，旅途氛圍韻味十足。",
    officialUrl: "https://frieren-anime.jp/"
  },
  {
    id: "warumono_san",
    title: "《休假的壞人先生》",
    islands: ["slice_of_life"],
    media: ["動畫", "漫畫"],
    tags: ["療癒", "搞笑"],
    decade: "2020s",
    synopsis: "侵略地球的邪惡組織幹部「壞人先生」，一到休假日就徹底拋開工作，去動物園看熊貓、去便利商店買冰淇淋，徹底貫徹工作與生活平衡的療癒日常。",
    note: "節奏慢悠悠又可愛，看完會跟著想好好休假一場。",
    officialUrl: "https://www.vap.co.jp/warumonosan-anime/"
  },
  {
    id: "tennen_joshi",
    title: "《我的新上司是天然呆》",
    islands: ["slice_of_life"],
    media: ["動畫", "漫畫"],
    tags: ["療癒", "搞笑"],
    decade: "2020s",
    synopsis: "因前上司職場霸凌而留下心理陰影的桃瀨，轉職後遇到外表帥氣卻極度天然呆的新上司白崎主任，每天都被主任可愛的天然舉動療癒身心。",
    note: "零壓力、純治癒的職場小品，能瞬間撫平一整天的疲憊。",
    officialUrl: "https://do-tennen.com/"
  },
  {
    id: "dekiru_neko",
    title: "《能幹貓今天也憂鬱》",
    islands: ["slice_of_life"],
    media: ["動畫", "漫畫"],
    tags: ["療癒", "搞笑"],
    decade: "2020s",
    synopsis: "工作能力強但生活白痴的上班族幸來，收養的黑貓諭吉竟然長成如熊般巨大且精通料理、打掃與裁縫的全能家事貓，每天操心主人的三餐與生活起居。",
    note: "溫馨又好笑的日常陪伴作，角色反差感十足。",
    officialUrl: "https://dekineko-anime.com/"
  },
  {
    id: "ame_to_kimi",
    title: "《和雨，和你》",
    islands: ["slice_of_life"],
    media: ["漫畫", "動畫"],
    tags: ["療癒"],
    decade: "2020s",
    synopsis: "在梅雨季的某天，小說家藤撿到一隻舉著牌子、堅稱自己是「狗」的神秘生物，一人一「犬」在雨聲與四季中展開安靜又可愛的同居生活。",
    note: "畫風清透、節奏舒緩，像雨天喝一杯熱茶般讓人安心。",
    officialUrl: "https://amekimi-anime.com/"
  },
  {
    id: "maruko",
    title: "《櫻桃小丸子》",
    islands: ["childhood_tv"],
    media: ["動畫", "漫畫"],
    tags: ["搞笑", "療癒"],
    decade: "1990s",
    synopsis: "以靜岡縣清水市為舞台，描寫小學三年級女孩櫻桃子（小丸子）與家人、同學之間充滿笑聲與生活感的小日常。",
    note: "小時候放學回家配飯必看的童年記憶，充滿昭和與平成初期的溫暖生活氣息。",
    officialUrl: "https://chibimaru.tv/"
  },
  {
    id: "atashinchi",
    title: "《我們這一家》",
    islands: ["childhood_tv"],
    media: ["動畫", "漫畫"],
    tags: ["搞笑", "療癒"],
    decade: "2000s",
    synopsis: "圍繞花媽、花爸、橘子與柚子一家四口展開的家庭喜劇，把買菜、省錢、做便當與校園瑣事畫得既誇張又親切。",
    note: "中文配音與片尾曲都深植記憶，熱鬧吵雜卻最讓人懷念的電視配飯神作。",
    officialUrl: "https://publications.asahi.com/feature/atashinchi/anniversary_30th/"
  },
  {
    id: "kochikame",
    title: "《烏龍派出所》",
    islands: ["childhood_tv"],
    media: ["動畫", "漫畫"],
    tags: ["搞笑", "少年"],
    decade: "1990s",
    synopsis: "龜有公園前派出所的巡查長兩津勘吉點子多又愛賺錢，總是把派出所和整條商店街捲進天馬行空的爆笑風波之中。",
    note: "童年電視台常駐經典，節奏明快爆笑，偶爾的淺草人情味回數也令人印象深刻。",
    officialUrl: "https://kochikame-50th.com/"
  }
];

let selectedIsland = null;
let searchKeyword = "";
let selectedMedia = "all";
let selectedDecade = "all";
let selectedGenreTag = "all";
let collectionCollapsed = false;
let lastIslandScreenPos = null;
let toastTimer = null;

const $ = id => document.getElementById(id);

function getIsland(id) {
  return islands.find(island => island.id === id);
}

function getWorkMediaList(work) {
  return Array.isArray(work.media) ? work.media : [work.media].filter(Boolean);
}

function getWorkGenreTags(work) {
  return Array.isArray(work.tags) ? work.tags : [work.tags].filter(Boolean);
}

function mountCalloutAboveCollectionOnMobile() {
  const drawer = $("collection") || document.querySelector(".collection-drawer");
  const stage = $("fullscreen-stage") || document.querySelector(".fullscreen-stage");
  const callout = $("island-callout") || document.querySelector(".island-callout");
  if (!callout) return;

  const isMobile = window.matchMedia("(max-width: 900px)").matches;
  if (isMobile && drawer) {
    if (!callout.dataset.origParentId && callout.parentElement) {
      callout.dataset.origParentId = callout.parentElement.id || "";
    }
    if (callout.parentElement !== drawer) {
      drawer.insertBefore(callout, drawer.firstChild);
    }
  } else if (!isMobile && stage && callout.parentElement === drawer) {
    const origParent = callout.dataset.origParentId ? $(callout.dataset.origParentId) : null;
    (origParent || stage).appendChild(callout);
  }
}

function scrollDrawerIntoViewOnMobile() {
  if (!window.matchMedia("(max-width: 900px)").matches) return;

  if (collectionCollapsed) {
    collectionCollapsed = false;
    syncCollectionDrawer();
  }

  const drawer = $("collection") || document.querySelector(".collection-drawer");
  if (!drawer) return;
  drawer.hidden = false;

  const callout = drawer.querySelector("#island-callout, .island-callout");
  const target =
    (callout && !callout.hidden ? callout : null) ||
    drawer.querySelector(".drawer-header, h2") ||
    drawer;

  requestAnimationFrame(() => {
    setTimeout(() => {
      target.scrollIntoView({ behavior: "auto", block: "start" });

      const rect = target.getBoundingClientRect();
      if (Math.abs(rect.top) > 10) {
        window.scrollBy(0, rect.top);
      }

      const stage = $("fullscreen-stage") || document.querySelector(".fullscreen-stage");
      if (stage && stage.scrollHeight > stage.clientHeight) {
        const sRect = stage.getBoundingClientRect();
        stage.scrollTop += rect.top - sRect.top;
      }
    }, 80);
  });
}

function showSceneToast(message, duration = 2600) {
  const el = $("scene-toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove("visible");
  }, duration);
}

function renderTagExplorer() {
  const decadeBar = $("decade-tag-bar");
  const mediaBar = $("media-tag-bar");
  const genreBar = $("genre-tag-bar");
  if (!decadeBar || !mediaBar) return;

  const allMedia = [...new Set(works.flatMap(getWorkMediaList))];
  const extraGenres = [...new Set(works.flatMap(getWorkGenreTags))].filter(
    t => !GENRE_TAG_ORDER.includes(t)
  );
  const allGenres = [...GENRE_TAG_ORDER, ...extraGenres];

  decadeBar.innerHTML = `
    <button type="button" class="tag-chip ${selectedDecade === "all" ? "active" : ""}" data-decade-chip="all">
      全部年代
    </button>
    ${DECADE_ORDER.map(d => {
      const count = works.filter(w => w.decade === d).length;
      return `<button type="button" class="tag-chip ${selectedDecade === d ? "active" : ""}" data-decade-chip="${d}">#${DECADE_LABELS[d]} (${count})</button>`;
    }).join("")}
  `;

  mediaBar.innerHTML = `
    <button type="button" class="tag-chip ${selectedMedia === "all" ? "active" : ""}" data-media-chip="all">
      全部載體
    </button>
    ${allMedia.map(m => {
      const count = works.filter(w => getWorkMediaList(w).includes(m)).length;
      return `<button type="button" class="tag-chip ${selectedMedia === m ? "active" : ""}" data-media-chip="${escapeHTML(m)}">#${escapeHTML(m)} (${count})</button>`;
    }).join("")}
  `;

  if (genreBar) {
    genreBar.innerHTML = `
      <button type="button" class="tag-chip ${selectedGenreTag === "all" ? "active" : ""}" data-genre-chip="all">
        全部屬性
      </button>
      ${allGenres.map(g => {
        const count = works.filter(w => getWorkGenreTags(w).includes(g)).length;
        return `<button type="button" class="tag-chip ${selectedGenreTag === g ? "active" : ""}" data-genre-chip="${escapeHTML(g)}">#${escapeHTML(g)} (${count})</button>`;
      }).join("")}
    `;

    genreBar.querySelectorAll("[data-genre-chip]").forEach(btn => {
      btn.addEventListener("click", () => {
        selectedGenreTag = btn.dataset.genreChip;
        renderAllViews();
      });
    });
  }

  decadeBar.querySelectorAll("[data-decade-chip]").forEach(btn => {
    btn.addEventListener("click", () => {
      selectedDecade = btn.dataset.decadeChip;
      renderAllViews();
    });
  });

  mediaBar.querySelectorAll("[data-media-chip]").forEach(btn => {
    btn.addEventListener("click", () => {
      selectedMedia = btn.dataset.mediaChip;
      renderAllViews();
    });
  });
}

function getFilteredWorks() {
  const kw = searchKeyword.trim().toLowerCase();

  return works.filter(work => {
    const matchesIsland =
      !selectedIsland || work.islands.includes(selectedIsland);

    const matchesSearch =
      !kw ||
      work.title.toLowerCase().includes(kw) ||
      work.synopsis.toLowerCase().includes(kw) ||
      work.note.toLowerCase().includes(kw) ||
      getWorkMediaList(work).some(m => m.toLowerCase().includes(kw)) ||
      getWorkGenreTags(work).some(t => t.toLowerCase().includes(kw));

    const matchesMedia =
      selectedMedia === "all" || getWorkMediaList(work).includes(selectedMedia);

    const matchesDecade =
      selectedDecade === "all" || work.decade === selectedDecade;

    const matchesGenre =
      selectedGenreTag === "all" || getWorkGenreTags(work).includes(selectedGenreTag);

    return matchesIsland && matchesSearch && matchesMedia && matchesDecade && matchesGenre;
  });
}

function renderActiveFilterSummary() {
  const bar = $("active-filter-summary");
  if (!bar) return;
  const pills = [];

  if (selectedIsland) {
    const isl = getIsland(selectedIsland);
    if (isl) {
      pills.push(`<button type="button" class="island-pill-btn" id="clear-island-pill">島嶼：${escapeHTML(isl.name)} ×</button>`);
    }
  } else {
    pills.push(`<span class="work-tag">全部島嶼</span>`);
  }

  if (selectedDecade !== "all") {
    pills.push(`<span class="work-tag decade-tag">#${escapeHTML(DECADE_LABELS[selectedDecade])}</span>`);
  }

  if (selectedGenreTag !== "all") {
    pills.push(`<span class="work-tag genre-tag">#${escapeHTML(selectedGenreTag)}</span>`);
  }

  if (selectedMedia !== "all") {
    pills.push(`<span class="work-tag">#${escapeHTML(selectedMedia)}</span>`);
  }

  if (searchKeyword.trim()) {
    pills.push(`<span class="work-tag">搜尋：${escapeHTML(searchKeyword.trim())}</span>`);
  }

  bar.innerHTML = pills.join("");

  $("clear-island-pill")?.addEventListener("click", () => {
    clearIslandSelection();
  });
}

function renderWorks() {
  const grid = $("works-grid");
  if (!grid) return;
  const filtered = getFilteredWorks();

  grid.innerHTML = "";

  filtered.forEach(work => {
    const mediaList = getWorkMediaList(work);
    const genreList = getWorkGenreTags(work);
    const decadeText = DECADE_LABELS[work.decade] || "年代未設定";

    const card = document.createElement("article");
    card.className = "work-card";
    card.tabIndex = 0;

    const genreTagsHtml = genreList
      .map(
        g => `<button type="button" class="work-tag clickable-tag genre-tag" data-filter-genre="${escapeHTML(g)}" title="查詢所有 #${escapeHTML(g)} 作品">#${escapeHTML(g)}</button>`
      )
      .join("");

    const mediaTagsHtml = mediaList
      .map(
        m => `<button type="button" class="work-tag clickable-tag" data-filter-media="${escapeHTML(m)}" title="查詢所有 #${escapeHTML(m)} 作品">#${escapeHTML(m)}</button>`
      )
      .join("");

    const islandBtnsHtml = work.islands
      .map(islId => {
        const isl = getIsland(islId);
        if (!isl) return "";
        return `<button type="button" class="island-pill-btn" data-select-island="${escapeHTML(isl.id)}" title="切換至「${escapeHTML(isl.name)}」">${escapeHTML(isl.name)}</button>`;
      })
      .join("");

    card.innerHTML = `
      <div>
        <h3>${escapeHTML(work.title)}</h3>
        <div class="tag-group">
          <button type="button" class="work-tag clickable-tag decade-tag" data-filter-decade="${escapeHTML(work.decade)}" title="查詢所有 #${escapeHTML(decadeText)} 作品">#${escapeHTML(decadeText)}</button>
          ${genreTagsHtml}
          ${mediaTagsHtml}
        </div>
        <p>${escapeHTML(work.note)}</p>
      </div>
      <div class="card-footer-meta">
        <div class="card-islands">${islandBtnsHtml}</div>
        <span class="card-more-hint">簡介與連結 ↗</span>
      </div>
    `;

    card.querySelectorAll("[data-filter-genre]").forEach(btn => {
      btn.addEventListener("click", event => {
        event.stopPropagation();
        const val = btn.dataset.filterGenre;
        selectedGenreTag = selectedGenreTag === val ? "all" : val;
        renderAllViews();
      });
    });

    card.querySelectorAll("[data-filter-media]").forEach(btn => {
      btn.addEventListener("click", event => {
        event.stopPropagation();
        const val = btn.dataset.filterMedia;
        selectedMedia = selectedMedia === val ? "all" : val;
        renderAllViews();
      });
    });

    card.querySelectorAll("[data-filter-decade]").forEach(btn => {
      btn.addEventListener("click", event => {
        event.stopPropagation();
        const val = btn.dataset.filterDecade;
        selectedDecade = selectedDecade === val ? "all" : val;
        renderAllViews();
      });
    });

    card.querySelectorAll("[data-select-island]").forEach(btn => {
      btn.addEventListener("click", event => {
        event.stopPropagation();
        selectedIsland = btn.dataset.selectIsland;
        renderIslandCallout(selectedIsland);
        renderIslandWorksBoxAndRing(selectedIsland);
        renderAllViews();
        window.moveWalkerToIsland?.(selectedIsland);
      });
    });

    card.addEventListener("click", () => openWorkModal(work));
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openWorkModal(work);
      }
    });

    grid.appendChild(card);
  });

  $("result-count").textContent = `共 ${filtered.length} 部作品`;
  $("empty-state").hidden = filtered.length !== 0;
  renderActiveFilterSummary();
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function openWorkModal(work, badgeText = "") {
  if (work.islands && work.islands.length > 0) {
    const targetIslandId =
      selectedIsland && work.islands.includes(selectedIsland)
        ? selectedIsland
        : work.islands[0];
    window.moveWalkerToIsland?.(targetIslandId);
  }

  const mediaList = getWorkMediaList(work);
  const genreList = getWorkGenreTags(work);
  const decadeText = DECADE_LABELS[work.decade] || "年代未設定";
  const links = getWorkLinks(work);

  const islandNames = work.islands
    .map(id => getIsland(id)?.name)
    .filter(Boolean)
    .join("、");

  $("work-modal-content").innerHTML = `
    <p class="eyebrow">WORK DETAILS</p>
    ${badgeText ? `<span class="modal-fortune-badge">${escapeHTML(badgeText)}</span>` : ""}
    <h2 id="modal-work-title">${escapeHTML(work.title)}</h2>
    <div class="tag-group">
      <span class="work-tag decade-tag">#${escapeHTML(decadeText)}</span>
      ${genreList.map(g => `<span class="work-tag genre-tag">#${escapeHTML(g)}</span>`).join("")}
      ${mediaList.map(m => `<span class="work-tag">#${escapeHTML(m)}</span>`).join("")}
    </div>
    <p class="modal-synopsis">${escapeHTML(work.synopsis)}</p>
    <div class="modal-note-box">
      <span class="modal-note-label">個人看點筆記</span>
      <p>${escapeHTML(work.note)}</p>
    </div>
    <div class="modal-meta-list">
      <div><strong>所屬氣質島嶼：</strong>${escapeHTML(islandNames || "未分類")}</div>
      <div><strong>作品屬性：</strong>${escapeHTML(genreList.length ? genreList.map(g => `#${g}`).join("、") : "未標記")}</div>
      <div><strong>作品載體／標籤：</strong>${escapeHTML(mediaList.join("、") || "未設定")}</div>
      <div><strong>所屬年代：</strong>${escapeHTML(decadeText)}</div>
    </div>
    <div class="modal-links">
      <a class="ext-link-btn baha" href="${escapeHTML(links.bahaUrl)}" target="_blank" rel="noopener noreferrer">
        巴哈姆特作品介紹 ↗
      </a>
      <a class="ext-link-btn official" href="${escapeHTML(links.officialUrl)}" target="_blank" rel="noopener noreferrer">
        官方網站／資訊 ↗
      </a>
    </div>
  `;

  $("work-modal").classList.add("visible");
  $("work-modal").setAttribute("aria-hidden", "false");
}

function closeWorkModal() {
  $("work-modal").classList.remove("visible");
  $("work-modal").setAttribute("aria-hidden", "true");
}

function recommendWorkFromIsland(islandId, sourceLabel = "小旅人私心推坑") {
  const pool = works.filter(w => w.islands.includes(islandId));
  const list = pool.length ? pool : works;
  const pick = list[Math.floor(Math.random() * list.length)];
  const isl = getIsland(islandId);

  selectedIsland = islandId;
  renderIslandCallout(islandId);
  renderIslandWorksBoxAndRing(islandId);
  renderAllViews();

  openWorkModal(
    pick,
    `✦ ${sourceLabel}${isl ? ` · 來自${isl.name}` : ""}`
  );
}

function renderIslandWorksBoxAndRing(islandId) {
  const ringLayer = $("radial-works-layer");
  if (!ringLayer) return;

  ringLayer.innerHTML = "";

  if (!islandId) return;

  const isl = getIsland(islandId);
  const islandWorks = works.filter(w => w.islands.includes(islandId));
  if (!isl || !islandWorks.length) return;

  const worldBox = $("world-container")?.getBoundingClientRect();
  if (!worldBox) return;

  let cx = lastIslandScreenPos ? lastIslandScreenPos.x : worldBox.width * 0.45;
  let cy = lastIslandScreenPos ? lastIslandScreenPos.y : worldBox.height * 0.5;

  cx = Math.max(120, Math.min(worldBox.width - 130, cx));
  cy = Math.max(110, Math.min(worldBox.height - 120, cy));

  const dot = document.createElement("div");
  dot.className = "radial-center-dot";
  dot.style.left = `${cx}px`;
  dot.style.top = `${cy}px`;
  ringLayer.appendChild(dot);

  const count = islandWorks.length;
  const radius = Math.min(148, Math.max(92, count * 13));

  islandWorks.forEach((w, idx) => {
    const angle = (Math.PI * 2 * idx) / count - Math.PI / 2;
    const nx = cx + Math.cos(angle) * radius;
    const ny = cy + Math.sin(angle) * radius;

    const nodeBtn = document.createElement("button");
    nodeBtn.type = "button";
    nodeBtn.className = "radial-work-node";
    nodeBtn.textContent = w.title;
    nodeBtn.style.left = `${nx}px`;
    nodeBtn.style.top = `${ny}px`;
    nodeBtn.addEventListener("click", event => {
      event.stopPropagation();
      openWorkModal(w);
    });
    ringLayer.appendChild(nodeBtn);
  });
}

function clearIslandSelection() {
  if (!selectedIsland) return;
  selectedIsland = null;
  renderIslandCallout(null);
  renderIslandWorksBoxAndRing(null);
  renderAllViews();
}

function selectIslandFrom3D(id, screenPt = null) {
  if (screenPt) {
    lastIslandScreenPos = screenPt;
  }
  selectedIsland = selectedIsland === id ? null : id;
  renderIslandCallout(selectedIsland);
  renderIslandWorksBoxAndRing(selectedIsland);
  renderAllViews();

  if (selectedIsland) {
    window.moveWalkerToIsland?.(selectedIsland);
    mountCalloutAboveCollectionOnMobile();
    scrollDrawerIntoViewOnMobile();
  }
}

function renderIslandCallout(id) {
  const panel = $("island-callout");
  if (!panel) return;

  if (!id) {
    panel.classList.remove("visible");
    panel.hidden = true;
    return;
  }

  const island = getIsland(id);
  if (!island) return;

  panel.hidden = false;
  const count = works.filter(w => w.islands.includes(id)).length;

  $("island-callout-content").innerHTML = `
    <p class="eyebrow">${escapeHTML(island.subtitle)}</p>
    <h3>${escapeHTML(island.name)}</h3>
    <p>${escapeHTML(island.description)}</p>
    <button type="button" class="callout-jump-btn" id="expand-and-show">
      展開右側查看 ${count} 部作品 →
    </button>
  `;

  $("expand-and-show")?.addEventListener("click", () => {
    collectionCollapsed = false;
    syncCollectionDrawer();
    scrollDrawerIntoViewOnMobile();
  });

  panel.classList.add("visible");
}

function syncCollectionDrawer() {
  const container = $("fullscreen-stage") || $("explorer-workspace");
  const drawer = $("collection");
  const btn = $("toggle-collection-panel");

  if (container) {
    container.classList.toggle("collection-collapsed", collectionCollapsed);
  }
  if (drawer) {
    drawer.hidden = collectionCollapsed;
  }
  if (btn) {
    btn.textContent = collectionCollapsed ? "展開清單 ◂" : "收合清單 ▸";
  }

  requestAnimationFrame(() => {
    mountCalloutAboveCollectionOnMobile();
    window.resize3DMap?.();
    if (selectedIsland) renderIslandWorksBoxAndRing(selectedIsland);
  });
  setTimeout(() => {
    window.resize3DMap?.();
    if (selectedIsland) renderIslandWorksBoxAndRing(selectedIsland);
  }, 60);
}

function get3DMapData() {
  return {
    islands,
    selectedIsland
  };
}

function clearFilters() {
  selectedIsland = null;
  searchKeyword = "";
  selectedMedia = "all";
  selectedDecade = "all";
  selectedGenreTag = "all";
  if ($("search-input")) $("search-input").value = "";

  renderIslandCallout(null);
  renderIslandWorksBoxAndRing(null);
  renderAllViews();
}

function renderAllViews() {
  renderTagExplorer();
  renderWorks();
  window.refresh3DMap?.();
}

window.selectIslandFrom3D = selectIslandFrom3D;
window.clearIslandSelection = clearIslandSelection;
window.get3DMapData = get3DMapData;
window.recommendWorkFromIsland = recommendWorkFromIsland;
window.showSceneToast = showSceneToast;

document.addEventListener("DOMContentLoaded", () => {
  renderAllViews();
  syncCollectionDrawer();
  window.addEventListener("resize", mountCalloutAboveCollectionOnMobile);

  $("search-input")?.addEventListener("input", event => {
    searchKeyword = event.target.value;
    renderWorks();
  });

  $("clear-filters")?.addEventListener("click", clearFilters);

  $("toggle-collection-panel")?.addEventListener("click", () => {
    collectionCollapsed = !collectionCollapsed;
    syncCollectionDrawer();
  });

  $("wander-step-btn")?.addEventListener("click", () => {
    const currentIndex = selectedIsland
      ? islands.findIndex(i => i.id === selectedIsland)
      : -1;
    const nextIsland = islands[(currentIndex + 1) % islands.length];
    selectedIsland = nextIsland.id;
    renderIslandCallout(selectedIsland);
    renderIslandWorksBoxAndRing(selectedIsland);
    renderAllViews();
    window.moveWalkerToIsland?.(nextIsland.id);
    mountCalloutAboveCollectionOnMobile();
  });

  $("fortune-pick-btn")?.addEventListener("click", () => {
    const randomIsland = islands[Math.floor(Math.random() * islands.length)];
    selectedIsland = randomIsland.id;
    renderIslandCallout(selectedIsland);
    renderIslandWorksBoxAndRing(selectedIsland);
    renderAllViews();
    window.moveWalkerToIsland?.(randomIsland.id);
    mountCalloutAboveCollectionOnMobile();
    showSceneToast(`🎲 小旅人正過橋前往「${randomIsland.name}」為你占卜今日作品…`, 2200);
    setTimeout(() => {
      recommendWorkFromIsland(randomIsland.id, "今日心情占卜推薦");
    }, 850);
  });

  $("close-work-modal")?.addEventListener("click", closeWorkModal);
  $("close-island-callout")?.addEventListener("click", () => {
    clearIslandSelection();
  });

  $("work-modal")?.addEventListener("click", event => {
    if (event.target.classList.contains("modal-backdrop")) {
      closeWorkModal();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeWorkModal();
    }
  });
});
