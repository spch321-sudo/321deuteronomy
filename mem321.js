/* 321聖經講義 · 記在心裡（mem321.js，申命記）
   把「讀過」變成「記住」：每章一頁記憶練習（一句帶走、三字訣、一幅畫面、闔上回想、對我說話、今天就做、講給一個人），
   再加首頁的「今日複習」——到期的卡片隔 1、3、7、21、60 天各回想一次，答得好間隔拉長，忘了就從頭來。
   資料只存在這支手機（S.mem）。與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak；題目沿用 assess321.js 的 PHP_ASSESS。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* 第幾次答對之後，隔幾天再複習 */
const MEM_MAX = 12;                         /* 一天最多幾張，約三分鐘 */
const MEM_BANK = {
  1: { ask: ["摩西提醒百姓，耶和華在曠野所行的路上怎樣待他們？",31,31], cloze: ["撫養你們","如同人撫養兒子一般"],
       keys: [["回","摩西在摩押地回顧，從何烈山出發的往事","1:1–8"],["審","選立有智慧的首領，審判不可看人的外貌","1:9–18"],["信","百姓不信不肯上去，只有迦勒專心跟從","1:19–46"]],
       pic: "曠野中，一位老人站在高處對一群人說話，他身後是一條走過的長路，天上的雲柱溫柔地為他們遮蔭。" },
  2: { ask: ["摩西說這四十年，耶和華－你的神怎樣？",7,7], cloze: ["常與你同在","一無所缺"],
       keys: [["繞","在西珥山繞行了許多日子，耶和華說夠了","2:1–3"],["足","四十年間，耶和華同在，一無所缺","2:4–7"],["過","過撒烈溪、過亞嫩谷，往前走","2:8–37"]],
       pic: "曠野的山腳下，一群人圍著一座山繞行的腳印，一隻手從雲裡指向北方的新路，路旁有一口水井。" },
  3: { ask: ["耶和華吩咐摩西，要怎樣對待約書亞？",28,28], cloze: ["勉勵他","使他膽壯"],
       keys: [["勝","擊敗巴珊王噩，耶和華說：不要怕他","3:1–11"],["求","摩西懇求過約旦河，神說：不要再提","3:23–26"],["托","登毗斯迦山遠望，並囑咐約書亞，把帶領百姓的重任託給他","3:27–29"]],
       pic: "高山頂上，一位白髮老人望向遠方的綠色美地，旁邊一位年輕人握著他的手，臉上帶著堅定的神情。" },
  4: { ask: ["你們在被分散的地方盡心盡性尋求耶和華的時候，會怎樣？",29,29], cloze: ["盡心盡性尋求他","就必尋見"],
       keys: [["聽","聽從並遵行律例，不加添、不刪減","4:1–14"],["警","謹慎不可雕刻偶像，耶和華是烈火、忌邪的神","4:15–28"],["尋","盡心盡性尋求就必尋見，惟有耶和華是神","4:29–40"]],
       pic: "一座冒著火光的山腳下，一群人低頭聆聽雲中傳來的聲音，遠處一個人跪在曠野，雙手向上尋求。" },
  5: { ask: ["摩西說，這約是與甚麼人立的？",3,3], cloze: ["我們今日","存活之人"],
       keys: [["約","神在何烈山與今日在這裡的人立約","5:1–5"],["十","十條誡命：愛神、愛人","5:6–21"],["畏","百姓怕得要死，求摩西代聽，神說願他們存敬畏的心","5:22–33"]],
       pic: "兩塊石版放在山頂的火光之中，山下一群人仰望，每個人的臉都被光照亮。" },
  6: { ask: ["摩西吩咐百姓，要用甚麼來愛耶和華－你的神？",5,5], cloze: ["盡心","盡性","盡力"],
       keys: [["聽","以色列啊，你要聽：耶和華是獨一的主","6:1–4"],["愛","盡心、盡性、盡力愛神，並教導兒女","6:5–9"],["記","進了美地吃飽的時候，不可忘記耶和華","6:10–25"]],
       pic: "夜晚的家中，燈下一位父親對著孩子低聲說話，門框上掛著寫了字的小盒子，窗外是遠方的星空。" },
  7: { ask: ["耶和華為甚麼專愛、揀選以色列人？",7,8], cloze: ["愛你們","救贖你們"],
       keys: [["揀","耶和華從萬民中揀選以色列作聖潔的子民","7:1–6"],["愛","揀選不是因人多，只因耶和華愛你們，守約施慈愛","7:7–11"],["記","不要懼怕，要牢牢記念耶和華在埃及所行的事","7:12–26"]],
       pic: "一群人中，最小的一個孩子被一隻大手輕輕舉起，周圍的人望著他，天空中有金色的光落在他身上。" },
  8: { ask: ["摩西說，賜嗎哪是要使百姓知道甚麼？",3,3], cloze: ["嗎哪","靠耶和華口裡所出的一切話"],
       keys: [["煉","四十年在曠野被苦煉、試驗、管教","8:1–6"],["足","美地有河有泉、有五穀果樹，吃得飽足就要稱頌","8:7–10"],["記","富足時不可心高氣傲，要記念貨財是神賜的","8:11–20"]],
       pic: "曠野的清晨，地上散著白色的小薄片，一個人跪著拾起，天空露出金色的光，旁邊有一個空的水袋。" },
  9: { ask: ["摩西說，耶和華賜美地不是因為甚麼？",6,6], cloze: ["並不是因你的義","硬著頸項的百姓"],
       keys: [["義","得美地不是因你的義，你本是硬著頸項的百姓","9:1–8"],["犢","百姓鑄牛犢，摩西摔碎兩塊石版","9:9–21"],["禱","摩西俯伏求：不要滅絕你的百姓","9:22–29"]],
       pic: "山下，一個人把兩塊石版高舉過頭，面前是一尊金色的牛犢，後面一群人驚惶地看著。" },
  10: { ask: ["耶和華向你所要的是甚麼呢？",12,12], cloze: ["敬畏耶和華","遵行他的道"],
       keys: [["版","重鑿兩塊石版，放在櫃中","10:1–11"],["要","神向你所要的：敬畏、遵行、愛他、事奉","10:12–16"],["愛","神為孤兒寡婦伸冤，我們也要憐愛寄居的","10:17–22"]],
       pic: "一個木櫃打開放在帳棚中，裡面是兩塊新的石版，一位旅人把手放在櫃旁，另一隻手牽著一個小孩。" },
  11: { ask: ["摩西說，耶和華－你神的眼目怎樣看顧那地？",12,12], cloze: ["所眷顧的","時常看顧那地"],
       keys: [["見","你們親眼看見耶和華所做的一切大事","11:1–9"],["眷","美地有山有谷、雨水滋潤，耶和華時常看顧","11:10–17"],["擇","把話存在心裡，並在祝福與咒詛之間選擇","11:18–32"]],
       pic: "兩座山之間，一道彩虹橫過山谷，山下田野有綠色的麥浪，一個人站在岔路口，手指向其中一條路。" },
  12: { ask: ["摩西說，你們要在耶和華面前，與誰一同歡樂？",12,12], cloze: ["無分無業的利未人","面前歡樂"],
       keys: [["擇","神選擇立他名的居所，要往那裡去敬拜","12:1–11"],["樂","全家和利未人一同在耶和華面前歡樂","12:12–19"],["慎","不可隨從別國的惡俗，不加添也不刪減","12:20–32"]],
       pic: "一座簡樸的聖所前，一家大小與僕人、陌生人圍著長桌，手拿著餅與果子，臉上都帶著笑容。" },
  13: { ask: ["摩西說，這是耶和華試驗你們，要知道甚麼？",3,3], cloze: ["試驗你們","盡心盡性愛"],
       keys: [["辨","神蹟奇事若引人離開神，就不可聽","13:1–5"],["試","即使最親近的人引誘，也不可依從，這是試驗愛神的心","13:6–11"],["查","聽見傳聞，要細細探聽查究，確實才處理","13:12–18"]],
       pic: "十字路口，一個人手拿著一卷書，面前是閃著光的幻象，他的另一隻手穩穩握著一根拐杖指向正確的路。" },
  14: { ask: ["每逢三年的末一年，要給誰吃，使他們吃得飽足？",28,29], cloze: ["孤兒寡婦","吃得飽足"],
       keys: [["子","你們是耶和華的兒女，聖潔的民","14:1–21"],["奉","十分取一，吃在耶和華面前，學習敬畏","14:22–27"],["飽","三年的十分之一，讓利未人、寄居的、孤兒寡婦吃得飽足","14:28–29"]],
       pic: "一張長長的餐桌上擺滿了食物，坐著老人、孩子、陌生旅人，一家之主笑著為每個人添飯。" },
  15: { ask: ["摩西說，窮人永不斷絕，所以要怎樣？",11,11], cloze: ["窮人永不斷絕","鬆開手"],
       keys: [["免","每逢七年，豁免債務","15:1–6"],["鬆","對窮乏的弟兄鬆開手，給的時候不愁煩","15:7–11"],["贈","釋放奴僕不使他空手，因你也曾是奴僕","15:12–23"]],
       pic: "一張撕開的借據飄落在地，一雙張開的手把一袋糧食遞給一位疲憊的旅人，旁邊有一道金色的光。" },
  16: { ask: ["摩西說，誰要一同在耶和華面前歡樂？",11,11], cloze: ["孤兒寡婦","面前歡樂"],
       keys: [["記","逾越節與無酵餅，一生一世記念出埃及","16:1–8"],["樂","七七節與住棚節，全家與寄居的、孤兒寡婦同樂","16:9–17"],["公","設立審判官，不屈枉正直，追求至公至義","16:18–22"]],
       pic: "秋天的田野旁，搭起了綠色的樹枝棚子，一家老少與陌生人圍坐，桌上有餅有果子，大家舉杯歡呼。" },
  17: { ask: ["王為何要把律法書抄錄一本、平生誦讀？",18,20], cloze: ["心高氣傲","離了這誡命"],
       keys: [["證","審判要憑兩三個人的口作見證","17:1–13"],["王","立耶和華所揀選的王，不可多加馬匹、妃嬪、金銀","17:14–17"],["誦","王要抄錄律法書，平生誦讀，免得心高氣傲","17:18–20"]],
       pic: "一位頭戴簡單冠冕的人，坐在桌前低頭抄寫一卷書，窗外是一座城，桌角有一盞燈。" },
  18: { ask: ["摩西說，耶和華要從你們弟兄中間給你們興起甚麼？",15,15], cloze: ["給你興起一位先知","聽從他"],
       keys: [["業","利未人無分無業，耶和華是他們的產業","18:1–8"],["潔","不可學外邦的占卜法術，要在神面前作完全人","18:9–14"],["聽","神興起一位像摩西的先知，要聽從他","18:15–22"]],
       pic: "一位先知站在百姓面前，手捧一卷書，身後是清晨的光，百姓專心傾聽，遠處有占卜者的帳棚被拋在後面。" },
  19: { ask: ["摩西吩咐要預備道路，使甚麼人可以逃到逃城去？",3,3], cloze: ["預備道路","逃到那裡去"],
       keys: [["逃","分定三座城，使誤殺人的可以逃去存活","19:1–13"],["界","不可挪移鄰舍的地界，那是先人所定的","19:14"],["證","憑兩三個人作見證，作假見證要查究","19:15–21"]],
       pic: "三條不同方向的道路通向三座城，一位喘氣的旅人跑向城門，守城的人張開雙手迎接他。" },
  20: { ask: ["祭司在百姓上陣前宣告，耶和華與你們怎樣？",4,4], cloze: ["與你們同去","拯救你們"],
       keys: [["同","耶和華與你們同去，為你們爭戰","20:1–4"],["歸","剛建房、種園、聘妻的人可先回家","20:5–9"],["和","攻城之前先宣告和睦的話，也顧惜結果子的樹","20:10–20"]],
       pic: "一排整齊的人站在山坡上，祭司站在前面，高舉雙手，天上有金色的光與一朵雲跟隨他們。" },
  21: { ask: ["經文說被掛的人，是在神面前怎樣？",23,23], cloze: ["被掛的人","受咒詛"],
       keys: [["潔","無頭案要洗手禱告，求神赦免，除掉流無辜血的罪","21:1–9"],["正","分產業不可因偏愛而失去公平","21:15–17"],["咒","被掛的人在神面前受咒詛，屍首當日葬埋","21:22–23"]],
       pic: "一座曠野的山谷裡，一群長老圍著一條溪水洗手，另一邊的山丘上有一個木架，投下長長的影子。" },
  22: { ask: ["看見弟兄的牛或驢跌倒在路上，要怎樣？",4,4], cloze: ["不可佯為不見","幫助他拉起來"],
       keys: [["還","看見弟兄的牛羊失迷，要牽回交還","22:1–3"],["扶","弟兄的牛驢跌倒，總要幫助拉起來","22:4"],["護","建房安欄杆，免得有人掉下流血","22:8"]],
       pic: "一條小路上，一個人彎腰與另一個人一同拉起跌倒的驢，旁邊有一個牽著失迷羊的牧人。" },
  23: { ask: ["耶和華怎樣對待巴蘭的咒詛？",5,5], cloze: ["咒詛的言語","變為祝福的話"],
       keys: [["變","神使巴蘭的咒詛變為祝福，因為神愛你","23:3–6"],["親","不可憎惡以東人與埃及人，記念自己曾經寄居","23:7–8"],["守","營要聖潔，逃來的奴僕不可欺負，許願要償還","23:9–25"]],
       pic: "山頂上，一個人張開口要咒詛，口中飛出的卻是白色的鴿子與金色的光，山下一群人仰頭望著。" },
  24: { ask: ["在田間收割，若忘下一捆，要怎樣？",19,19], cloze: ["忘下一捆","孤兒寡婦"],
       keys: [["喜","新婚的人在家清閒一年，使妻快活","24:5"],["還","當頭日落還他，工價當日給他，不欺負窮人","24:6–18"],["留","收割忘下的、橄欖葡萄所剩的，留給寄居的與孤兒寡婦","24:19–22"]],
       pic: "黃昏的麥田邊，田主指著角落裡留下的一捆麥子，一位老婦人與一個孩子正走過來拾取。" },
  25: { ask: ["牛在場上踹穀的時候，要怎樣對待牠？",4,4], cloze: ["踹穀","籠住牠的嘴"],
       keys: [["公","審判官定義人有理，定惡人有罪，責打不可過數","25:1–3"],["牛","踹穀的牛不可籠住牠的嘴，勞力的當得分享","25:4"],["平","用公平的法碼與升斗，行非義的是神所憎惡","25:13–16"]],
       pic: "一位農夫牽著牛在禾場上踹穀，牛正低頭吃著麥穗，旁邊一架天秤的兩邊一樣平衡。" },
  26: { ask: ["獻初熟時，要在耶和華面前述說，自己的祖先原是怎樣的人？",5,5], cloze: ["將亡的亞蘭人","下到埃及寄居"],
       keys: [["獻","把初熟的土產盛在筐子裡，獻在神的壇前","26:1–4"],["述","述說歷史：將亡的亞蘭人，神聽見、領出來、賜地","26:5–15"],["認","今日彼此承認：你認耶和華為神，耶和華認你為子民","26:16–19"]],
       pic: "一位農夫手捧滿滿一筐初熟的果子，走在通往聖所的小路上，路旁的人都笑著與他一起上去。" },
  27: { ask: ["摩西對以色列人說，要怎樣聽，並你今日成為甚麼？",9,9], cloze: ["默默靜聽","你神的百姓"],
       keys: [["石","過約旦河當天，立大石頭，把律法的話寫在上面","27:1–8"],["靜","要默默靜聽，你今日成為耶和華的百姓了","27:9–10"],["應","兩座山上宣告祝福與咒詛，百姓回應「阿們」","27:11–26"]],
       pic: "兩座山之間，山谷中一群人齊聲高呼，山上的石頭上刻著白色的字，天空露出晨光。" },
  28: { ask: ["摩西說，若聽從耶和華你神的話，會怎樣？",2,2], cloze: ["這以下的福","必追隨你"],
       keys: [["聽","留意聽從耶和華的話，謹守遵行","28:1"],["福","福必追隨：城裡田間、出入都蒙福，神開天上的府庫","28:2–14"],["警","不聽從的後果極其沉重，因為富有時不歡心樂意事奉","28:15–68"]],
       pic: "雨過天晴的田野，一條金色的路從麥田的中間延伸向遠方，路上的人抬頭微笑，天空開著一道光。" },
  29: { ask: ["經文說，隱祕的事與明顯的事，各屬於誰？",29,29], cloze: ["隱祕的事","明顯的事"],
       keys: [["約","在摩押地再立約，老少男女與寄居的都站在神面前","29:1–15"],["警","警戒心裡偏離神，惡根生出苦菜","29:16–28"],["祕","隱祕的事屬耶和華，明顯的事屬我們，好叫我們遵行","29:29"]],
       pic: "一個厚重的門半掩著，門縫裡透出金光，門前的人手裡拿著一卷書，抬頭望著，臉上平靜。" },
  30: { ask: ["摩西說，為甚麼要愛耶和華、聽從他、專靠他？",20,20], cloze: ["他是你的生命","日子長久"],
       keys: [["歸","盡心盡性歸向耶和華，神必憐恤並招聚你回來","30:1–10"],["近","這話離你甚近，就在你口中，在你心裡","30:11–14"],["揀","生與福，死與禍，要揀選生命","30:15–20"]],
       pic: "一個人站在岔路口，一邊是綠色的草地與泉水，一邊是乾枯的荒原，他的手伸向有光的那條路。" },
  31: { ask: ["摩西對約書亞說，耶和華會怎樣待他？",8,8], cloze: ["必不撇下你","也不丟棄你"],
       keys: [["交","摩西把領導交給約書亞，勉勵他剛強壯膽","31:1–8"],["念","每七年在住棚節，向男女孩子和寄居的念律法","31:9–13"],["歌","神吩咐寫一篇歌，律法書放在約櫃旁作見證","31:14–30"]],
       pic: "一位老人把手放在年輕人的肩上，後面是一個約櫃與一卷打開的書，天空有雲柱降下。" },
  32: { ask: ["摩西在歌中說，耶和華怎樣像鷹那樣對待他的百姓？",11,11], cloze: ["鷹攪動巢窩","背在兩翼之上"],
       keys: [["磐","神是磐石，作為完全，公平正直","32:1–6"],["鷹","神在曠野如鷹攪動巢窩，把雛鷹背在兩翼之上","32:7–14"],["命","肥胖時離棄神的警告；神的話乃是你們的生命","32:15–52"]],
       pic: "高崖上，一隻大鷹展開雙翼，雛鷹站在牠的背上，下方是一片荒涼的曠野與一個仰望的旅人。" },
  33: { ask: ["摩西說，永生的神是你的甚麼？",27,27], cloze: ["你的居所","永久的膀臂"],
       keys: [["福","神人摩西未死之先，為各支派祝福","33:1–25"],["居","永生的神是你的居所，永久的膀臂在你以下","33:26–27"],["盾","以色列蒙拯救，神是盾牌，是威榮的刀劍","33:28–29"]],
       pic: "黃昏的山丘上，一位年邁的老人張開雙手向一群人祝福，一雙巨大的手託著他們的腳下，遠處有金色的雲。" },
  34: { ask: ["以後以色列中再沒有興起先知像摩西的，因為他是怎樣的人？",10,10], cloze: ["像摩西的","面對面"],
       keys: [["登","摩西登上毗斯迦山頂，看見應許之地","34:1–4"],["哀","摩西死在摩押地，神親自埋葬，百姓哀哭三十日","34:5–8"],["面","約書亞接棒；再沒有先知像摩西，與神面對面","34:9–12"]],
       pic: "山頂上，一位老人望向遠方的綠色土地，手中的杖放在身邊，身後有一道光，山下的人群安靜地低著頭。" }
};
const MEM_TIPS = [
  ['闔上再想', '讀十遍不如闔上課文想一遍。想不起來也沒關係，「用力想」的那一下，正是記憶在生根。'],
  ['隔幾天再想', '剛讀完的一兩天忘得最快。在快忘未忘的時候拉回來一次，就能記得更久，所以複習要隔 1、3、7、21、60 天。'],
  ['少就是多', '一章只帶走一句金句、三個字。抓得住的，才帶得走。'],
  ['配一幅畫面', '文字加上畫面，記憶就多一個把手。想到那個畫面，經文就跟著回來。'],
  ['連到自己', '問一句「這跟我有甚麼關係」。與自己生命有關的，心會自動留下來。'],
  ['講給一個人', '能講給別人聽，才是真的懂了。講的時候，自己記得最牢。'],
  ['睡前三十秒', '睡前把金句在心裡過一遍，睡著的時候，大腦會替你把它存好。']
];

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memRef(n){ return String(meta(n).mv.r).replace(/(\d+)--(\d+)/g,function(m,a,b){return a===b?a:a+'\u2013'+b;}).replace(/^申/, '申命記 '); }
function memAskRef(n){ const k = MEM_BANK[n].ask; return '申命記 ' + n + ':' + k[1] + (k[2] > k[1] ? '–' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(''); }   /* 答案直接取經文（和合本），不另外改寫 */
function memAskHtml(n){ return `<p style="margin:0">「${esc(memAskTxt(n))}」</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){ try { return (PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; } catch(e){ return []; } }
function memBlank(n){ let t = meta(n).mv.t; MEM_BANK[n].cloze.forEach(w => { t = t.replace(w, '\u0001' + w + '\u0002'); }); return t; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = ref.slice(0, i), cv = ref.slice(i + 1);   /* 章節也要記：出處一起挖空 */
  return esc(memBlank(n)).replace(/\u0001([^\u0002]*)\u0002/g, (m, w) => open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${'＿'.repeat(Math.max(2, w.length))}</span>`)
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">＿:＿</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }

/* ---------- 卡片 ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => a.push('q' + i)); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = id.split('.'), n = +p[0], k = p[1], b = MEM_BANK[n], m = meta(n);
  if (k === 'v') return { n, kind:'self', tag:'金句', q:`第 ${n} 章的金句怎麼說？連章節一起背出來。`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'章節', q:`「${m.mv.t}」這句話在聖經哪一卷、第幾章第幾節？`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'三字訣', q:`第 ${n} 章的三個字是哪三個？各代表甚麼？`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'經文回想', q:b.ask[0] + '（第 ' + n + ' 章）', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'回想題', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('已加入複習，明天開始'); render();
}
function memRate(id, g){   /* g：2 記得　1 模糊　0 忘了 */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- 每章的「記憶」分頁 ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* 遮幾個字 →（看答案）整句顯示 →（再全部遮起來）整句遮住 →（看答案）整句顯示 … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = '看答案'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = '再全部遮起來'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* 點金句：整句遮住／恢復 */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + '。' + memRef(n), '本章金句'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `【申命記 第 ${n} 章　${m.t}】\n「${m.mv.t}」（${memRef(n)}）\n三個字：${b.keys.map(x => x[0] + '—' + x[1]).join('；')}\n`;
  if (st.rec.trim()) t += `我的領受：${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `今天就做：${st.when.trim() || '＿＿'}的時候，我要${st.act.trim() || '＿＿'}。\n`;
  t += '—— 321申命記講義';
  try { if (S.set.sc && typeof toSC === 'function') t = toSC(t); } catch(e){}
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('已複製，貼給你想分享的那一位'); return; } catch(e){}
  prompt('請複製下面的內容', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">想好了，看答案</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">一　一句帶走</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">點一下，金句和章節就一起遮住，試著連章節背出來；再點一下恢復。</p>
    <p class="muted" style="margin:0 0 6px">遮住幾個字和章節，先在心裡補上，再看答案：</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">看答案</button><button class="btn" onclick="memSay(${n})">🔊 聽金句</button></div></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">二　三字訣</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('<span class="muted">、</span>')}</p>
    <p class="muted" style="margin:0 0 4px">先想每個字代表甚麼，再點開。點答案可以再遮住。</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${x[0]}</b>　是甚麼？</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">三　一幅畫面</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">閉上眼睛，把這幅畫面在心裡看一遍。</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">四　闔上回想</p><p class="muted" style="margin:0 0 4px">不翻課文，先說出來（說出聲音更好），再看答案。想不起來也沒關係。</p>
    <p class="muted sm" style="margin:0 0 4px">看過答案後，點一下答案就遮住，默想、說出來；再點一下，對照自己說的對不對。</p>
    ${ask('1　' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2　用自己的話說：這一章最重要的一件事是甚麼？', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3　這一章要我這一週做甚麼？', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">五　對我說話</p><p class="muted" style="margin:0 0 8px">這一章，神對我說了甚麼？寫一句就好。</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="這一章，我最大的領受是……">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">六　今天就做</p><p class="muted" style="margin:0 0 8px">講好時間和地方，就容易做到。</p>
    <p style="margin:0 0 6px">今天</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="例如：晚飯後、開會前" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">的時候，我要</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="例如：向太太說一句感謝" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">七　講給一個人</p><p class="muted" style="margin:0 0 10px">把金句、三個字和你的領受，傳給你的「2」或小家。講過一次，自己記得最牢。</p>
    <button class="btn" onclick="memShare(${n})">分享這一章</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">八　隔幾天再想一次</p>`
    + (st.on ? `<p style="margin:0 0 10px">✓ 這一章已加入複習。到期的卡片會出現在首頁「今日複習」。</p><button class="btn" onclick="go('today')">回首頁</button>`
             : `<p style="margin:0 0 10px">把這一章加入「今日複習」：明天、第 3 天、第 7 天、第 21 天、兩個月後，各回想一次，每次約三分鐘。</p><button class="btn pri" onclick="memOn(${n})">加入每日複習</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">睡前三十秒：今晚睡前，把金句在心裡過一遍。</p></div>`;
  h += `<details class="card mem-c"><summary><b>為甚麼這樣記得住？七個要訣</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}　${t[0]}</b><br><span class="muted">${t[1]}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">方法只是鬆土澆水，叫真理生根結果的是聖靈。「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p></details>`;
  return h + '</div>';
}
/* 講義分頁最後的提要卡 */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n);
  return `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">記在心裡</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">點金句可連章節一起遮住／恢復</p>
    <p style="margin:0 0 12px">三個字：${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('、')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">做這一課的記憶練習</button>
    <p class="muted sm" style="margin:10px 0 0">讀完先別走：闔上課文想一遍，比再讀一遍記得更久。</p></div>`;
}
/* 首頁的「今日複習」 */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length;
  if (!total) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">讀過容易忘。讀完一章，到那一章的「記憶」分頁做一次練習，再加入複習，真理就一步步存在心裡。</p><button class="btn" onclick="go('course',${S.last || 1},'mem')">看第 ${S.last || 1} 章的記憶練習</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0;
  if (due) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">今天有 <b class="mem-key">${Math.min(due, MEM_MAX)}</b> 張卡片到期，約三分鐘。${sk ? `已連續 ${sk} 天。` : ''}</p><button class="btn pri" onclick="memOpen()">開始複習</button></div>`;
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0">${memDoneToday() ? '✓ 今天的複習做完了。' : '今天沒有到期的卡片。'}${sk ? `已連續 ${sk} 天。` : ''}${nx ? `下一次：${dd <= 1 ? '明天' : dd + ' 天後'}。` : ''}</p></div>`;
}

/* ---------- 複習畫面（蓋在最上層） ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('今天沒有到期的卡片'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* 不同章混著複習 */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>今日複習　${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body"><p class="eyebrow">第 ${c.n} 章 · ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* 選項每次換位置，免得只記住「第幾個」 */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">先在心裡（或開口）回答，再看答案。</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">看答案</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>你記得多少？</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">忘了</button><button class="btn" onclick="memAns(1)">模糊</button><button class="btn pri" onclick="memAns(2)">記得</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? '答對了。' : '再記一次：'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">下一張</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memRate(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* 忘了的，這一輪最後再看一次（不重複計分） */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>今日複習</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">✓</p><p class="mem-ques">今天的複習做完了</p>
    <p>${MEM_ST.all} 張裡記得 ${MEM_ST.ok} 張。${r.streak.n > 1 ? `已連續 ${r.streak.n} 天。` : ''}</p>
    <p class="muted">${left ? `還有 ${left} 張到期，可以明天再做。` : (nx ? `下一次複習：${dd <= 1 ? '明天' : dd + ' 天後'}。` : '')}</p>
    <p class="muted" style="margin:22px 0">「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p>
    <button class="btn pri mem-wide" onclick="memClose()">完成</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.75}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.7;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:2px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:30px;margin:0 0 6px}.mem-key{color:var(--pine);font-size:1.12em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.75}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.6;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.6;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px}`;
  document.head.appendChild(st);
  /* 本檔比主程式晚載入：首頁已經畫過一次，補畫一次讓「今日複習」出現 */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'); if (n) o[id] = by; else delete o[id]; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
