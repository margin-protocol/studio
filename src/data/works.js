/**
 * 作品檔案資料
 * ------------------------------------------------------------
 * 新增作品：複製一筆物件、改掉內容即可，畫面會自動出現。
 *
 * 欄位說明
 *   id           網址用的代稱，例如 /archive/little-days（英數與連字號）
 *   code         檔案編號
 *   title        作品名稱
 *   subtitle     中文副標（可省略）
 *   category     分類 id，見 taxonomy.js
 *   status       狀態 id，見 taxonomy.js
 *   releaseDate  發布日期，格式 'YYYY-MM-DD'；未知請填 null（畫面顯示「未公開」）
 *   summary      一句話簡介（卡片與搜尋使用）
 *   description  詳細介紹，每個字串一段
 *   tags         關鍵字，會被搜尋
 *   linkKey      外部連結代號，網址寫在 src/config/links.js
 *   playKey      遊玩連結代號（可省略），有填才會顯示「前往遊玩」
 *   cover        封面圖片路徑，例如 '/covers/little-days.webp'（放在 public/covers/）
 *                填 null 時使用程式產生的幾何封面
 *   motif        幾何封面圖樣：'calendar' | 'pages' | 'lattice' | 'void' | 'door' | 'phone' | 'chairs' | 'cards' | 'spread' | 'core'
 *   ogImage      作品頁專屬分享圖（可省略，1200×630），例如 '/works/<id>/og.jpg'；沒填用全站分享圖
 *   gallery      作品圖集（可省略）：[{ src: '/works/<id>/01.webp', alt: '圖片說明' }]，圖片放在 public/works/<id>/
 *   featured     是否顯示在首頁精選
 *   en           英文版（/en）文字：title、subtitle、summary、description、tags、chapters、closing
 *                沒填的欄位沿用中文；chapters 依順序對應，圖片沿用中文版
 *                英文撇號請用直引號 '（思源宋體的 ’ 會顯示成全形）
 */

export const works = [
  {
    id: 'little-days',
    code: 'MP-001',
    title: 'little-days',
    subtitle: '生活提醒與紀錄工具',
    category: 'digital-product',
    status: 'live',
    releaseDate: null,
    summary: '記下生活裡那些「上一次是什麼時候」的小事，讓日常有跡可循。',
    description: [
      'little-days 是一個生活提醒與紀錄工具。它不催促你把每件事做得完美，只是安靜地替你記住：上一次換貓砂、上一次澆花、上一次打電話給某個人，是哪一天。',
      '日常的重複常常讓人失去時間感。這個工具想做的，是在那些容易被遺忘的間隔裡，留下一點可以回頭查看的痕跡。',
    ],
    tags: ['生活', '提醒', '紀錄', 'PWA', 'tool'],
    linkKey: 'littleDays',
    cover: null,
    motif: 'calendar',
    en: {
      subtitle: 'A quiet log for everyday intervals',
      summary: 'For the small things you only ever ask about afterwards — when was the last time? — so the everyday leaves a trail.',
      description: [
        'little-days is a tool for reminders and records. It never presses you to do everything perfectly; it simply remembers for you — the last time you changed the litter, watered the plants, or called someone, and which day that was.',
        'Repetition has a way of dissolving our sense of time. This tool tries to leave a few traces in those easily forgotten intervals, something you can turn back and look at.',
      ],
      tags: ['everyday', 'reminders', 'records', 'PWA', 'tool'],
    },
    featured: false,
  },
  {
    id: 'off-page',
    code: 'MP-002',
    title: 'Off-Page',
    subtitle: '岔頁',
    category: 'narrative',
    status: 'live',
    releaseDate: null,
    summary: '角色、世界觀與互動敘事創作的入口——故事在正文之外岔開的地方。',
    description: [
      'Off-Page 收納角色、世界觀與互動敘事的創作。它像一本書裡被折起的那一頁：不在主線上，卻藏著另一條路。',
      '這裡是多個故事世界的入口，每一扇門後都有各自的規則、人物與尚未寫完的段落。',
    ],
    tags: ['角色', '世界觀', '互動敘事', 'narrative'],
    linkKey: 'offPage',
    cover: null,
    motif: 'pages',
    en: {
      subtitle: 'The Forked Page',
      summary: 'A doorway to characters, worlds and interactive narrative — the place where stories branch away from the main text.',
      description: [
        'Off-Page gathers characters, worldbuilding and interactive narrative. It is like the folded corner of a book: not on the main line, yet hiding another path.',
        'It is an entrance to many story-worlds. Behind each door are its own rules, its own people, and passages not yet finished.',
      ],
      tags: ['characters', 'worldbuilding', 'interactive narrative', 'narrative'],
    },
    featured: true,
  },
  {
    id: 'lexnote',
    code: 'MP-003',
    title: 'LEXNOTE',
    subtitle: '法律知識庫',
    category: 'knowledge',
    status: 'live',
    releaseDate: null,
    summary: '整理法律考點、考題、體系圖與判決的知識庫，讓條文之間的關係變得可見。',
    description: [
      'LEXNOTE 是一個法律知識庫的構想：把考點、考題、體系圖與判決放進同一個系統，讓原本散落在筆記與書頁之間的知識，能夠互相連結、被重新檢索。',
      '公開版不需要帳號，資料只存在使用者自己的瀏覽器裡。',
    ],
    tags: ['法律', '考點', '判決', '體系圖', 'knowledge base'],
    linkKey: 'lexnote',
    cover: null,
    motif: 'lattice',
    en: {
      subtitle: 'A legal knowledge base',
      summary: 'A knowledge base of exam points, past questions, doctrine maps and case law — making the relations between provisions visible.',
      description: [
        'LEXNOTE is a legal knowledge base: exam points, past questions, doctrine maps and judgments held in one system, so that knowledge once scattered across notes and pages can be linked together and searched anew.',
        'The public version needs no account; your data stays in your own browser.',
      ],
      tags: ['law', 'exam points', 'case law', 'doctrine maps', 'knowledge base'],
    },
    featured: false,
  },
  {
    id: 'null',
    code: 'MP-004',
    title: 'NULL',
    subtitle: '無分類者',
    category: 'experimental',
    status: 'live',
    releaseDate: null,
    summary: '當所有人都能被預測，只有你無法被分類。以風險預測系統為主題的互動敘事世界。',
    description: [
      'NULL 是一個以風險預測系統為主題的近未來互動敘事世界。系統替每個人給出分數，而故事從那些無法被歸類、被標記為空值的人開始。',
    ],
    tags: ['科幻', '互動敘事', '系統', 'experimental'],
    linkKey: 'null',
    playKey: 'playNull',
    cover: null,
    motif: 'void',
    en: {
      subtitle: 'null', // 湘 12/2：「無分類者」的英文就是 null
      summary: 'When everyone can be predicted, only you cannot be classified. An interactive narrative world built around a risk-prediction system.',
      description: [
        'NULL is a near-future interactive narrative world built around a risk-prediction system. The system assigns everyone a score — and the story begins with those who cannot be sorted, the ones marked as null.',
      ],
      tags: ['science fiction', 'interactive narrative', 'systems', 'experimental'],
    },
    featured: true,
  },
  {
    id: 'seventh-marriage-registry',
    code: 'MP-005',
    title: '第七婚籍管理處',
    subtitle: '一紙婚籍，萬種人生',
    category: 'narrative',
    status: 'live',
    releaseDate: null,
    summary: '冥府的婚籍管理處發現一份原契受損。你與伴侶必須穿越不同世界，走完三段人生，讓契約重新成立。',
    description: [
      '第七婚籍管理處是一部冥府奇幻互動敘事。一對伴侶的婚籍原契出現破損，為了修復它，你們將穿越古代、現代、奇幻與未來等不同世界，完成「三境驗契」。',
      '進入之前，你可以自訂自己與伴侶的名字、外貌、性別、性格與起始關係。選定的角色會陪你走過每一段人生，不會在途中更換。',
    ],
    tags: ['冥府', '互動敘事', '奇幻', '多世界', 'narrative'],
    linkKey: 'seventhRegistry',
    playKey: 'playSeventhRegistry',
    cover: null,
    motif: 'door',
    en: {
      title: 'The Seventh Registry',
      subtitle: 'One marriage record, a thousand lives',
      summary: 'In the underworld\'s marriage registry, an original contract has been damaged. You and your partner must cross into other worlds and live three lives before the bond can hold again.',
      description: [
        'The Seventh Registry is an underworld fantasy told as interactive narrative. The original marriage contract binding two partners has torn; to mend it, you pass through ancient, modern, fantasy and future worlds to complete the Trial of Three Realms.',
        'Before you enter, you can set the names, appearance, gender, personality and starting relationship of yourself and your partner. The characters you choose stay with you through every life — they are never swapped along the way.',
      ],
      tags: ['underworld', 'interactive narrative', 'fantasy', 'many worlds', 'narrative'],
    },
    featured: true,
  },
  {
    id: 'phone-widget',
    code: 'MP-006',
    title: '手機小工具',
    subtitle: '角色主畫面小工具',
    category: 'digital-product',
    status: 'live',
    releaseDate: null,
    summary: '讓角色住進 iPhone 主畫面，看時間跟你說話。抬頭就看得到，不用打開任何 app。',
    description: [
      '以 Scriptable 製作的 iPhone 主畫面小工具。角色會依早晚、星期、季節、上班日或休假日說不同的話，提醒你帶傘、加外套、喝水或充電，也會記得你們認識了多少天，在紀念日說些特別的話。',
      '輕點畫面可以摸頭、捏臉、牽手、擁抱，每種互動都有各自的反應；點一下台詞，就能進入聊天頁和她說話。她每天也會留下一篇日記。',
      '可以依照說明自己動手製作，也提供換上自己角色的委託。',
    ],
    tags: ['iPhone', '小工具', 'Scriptable', '角色', '聊天', 'widget'],
    linkKey: 'phoneWidget',
    cover: null,
    motif: 'phone',
    en: {
      title: 'Phone Widget',
      subtitle: 'A character for your home screen',
      summary: 'Lets a character live on your iPhone home screen and speak to you as the hours pass. There whenever you glance down — no app to open.',
      description: [
        'An iPhone home-screen widget built with Scriptable. The character speaks differently by morning or night, weekday, season, workday or day off; reminds you to take an umbrella, put on a jacket, drink water or charge your phone; and remembers how many days you have known each other, saving something special for anniversaries.',
        'Tap to pat her head, pinch her cheek, hold her hand or hug her — each gesture has its own response. Tap a line of dialogue to open a chat and talk with her. She also leaves a diary entry every day.',
        'You can build one yourself by following the guide, or commission a version with your own character.',
      ],
      tags: ['iPhone', 'home screen', 'Scriptable', 'characters', 'chat', 'widget'],
    },
    featured: false,
  },
  {
    id: 'the-unfinished-love',
    code: 'MP-007',
    title: '愛的未完成式',
    subtitle: 'THE UNFINISHED LOVE',
    category: 'narrative',
    status: 'live',
    releaseDate: null,
    summary: '離婚協議書已經放在桌上，但還沒有人簽名。一場關於婚姻、選擇與告別的 AI 互動敘事。',
    description: [
      '《愛的未完成式》是一部以婚姻、離婚協商與關係選擇為核心的 AI 互動敘事。故事開始於一份尚未簽署的離婚協議書：你可以試著修復，也可以選擇離開。',
      '婚姻的背景由你自己設定，透過自由對話與角色互動推進故事。對方有自己的意志，可以接受、拒絕、猶豫，或提出自己的條件；故事不保證復合，也沒有預先寫好的結局。',
      '家務、經濟、承諾與那些沒有說出口的事情，都是婚姻的一部分。作品於 ChelizAI 遊玩。',
    ],
    tags: ['婚姻', '離婚協商', '互動敘事', 'AI 互動', 'ChelizAI', 'narrative'],
    linkKey: 'theUnfinishedLove',
    playKey: 'playTheUnfinishedLove',
    cover: null,
    motif: 'chairs',
    en: {
      title: 'The Unfinished Love',
      subtitle: 'Love, in the imperfect tense',
      summary: 'The divorce papers are already on the table, but no one has signed. An AI interactive narrative about marriage, choice and farewell.',
      description: [
        'The Unfinished Love is an AI interactive narrative about marriage, divorce negotiation and the choices a relationship asks of us. It begins with a divorce agreement not yet signed: you may try to mend things, or choose to leave.',
        'You set the background of the marriage yourself, and the story moves through free conversation and interaction. Your partner has a will of their own — they may accept, refuse, hesitate, or name their own terms. Reconciliation is not promised, and no ending is written in advance.',
        'Housework, money, promises and the things left unsaid are all part of a marriage. Played on ChelizAI.',
      ],
      tags: ['marriage', 'divorce negotiation', 'interactive narrative', 'AI interaction', 'ChelizAI', 'narrative'],
    },
    featured: true,
  },
  {
    id: 'between-the-pages',
    // 2026-11 由「小湘收集器」改名，舊網址 /archive/siang-collector/ 會自動轉過來
    aliases: ['siang-collector'],
    code: 'MP-008',
    title: '頁間居民',
    subtitle: 'BETWEEN THE PAGES',
    category: 'digital-product',
    status: 'live',
    releaseDate: null,
    summary: '故事之外，亦有生活。孵蛋、收集、討伐、料理、出門合照，和書頁之間的居民們一起生活。免下載，手機打開就能玩。',
    description: [
      '頁間居民是一款手機瀏覽器就能玩的收藏養成小遊戲，前身是「小湘收集器」。故事之外，亦有生活：每一個落筆而生的靈魂，都在這裡擁有自己的歸處。',
      '替蛋保溫、注入能量，迎接一位位居民；挑三位居民組隊去討伐，用撿回來的食材下廚，再派她們出門，帶回旅行照片。不用急著學會所有事，先陪一顆蛋長大，再慢慢把這個家變熱鬧。',
      '一切從小湘開始，一百多位小湘各有各的個性和小故事；翻過這一頁，第一扇門後是異世・墨痕江湖。免下載，加到手機主畫面就像一般 App。',
    ],
    tags: ['收集', '養成', '孵蛋', '討伐', '料理', '小遊戲', 'PWA', 'game'],
    linkKey: 'betweenThePages',
    playKey: 'playBetweenThePages',
    cover: null,
    motif: 'spread',
    chapters: [
      {
        title: '孵蛋・收集',
        lead: '先陪一顆蛋長大，迎接一位位居民',
        text: '替蛋保溫、注入能量，迎接一位位居民。圖鑑會替你記下她們的故事、好感度，還有你們相遇的那一天。',
        image: '/works/between-the-pages/dex.webp',
      },
      {
        title: '討伐',
        lead: '挑三位居民組隊出發，一章一章打下去',
        text: '挑三位居民組隊出發，一章一章打下去。好感滿了的組合，還可能觸發隱藏羈絆。',
        image: '/works/between-the-pages/battle.webp',
      },
      {
        title: '料理',
        lead: '用討伐撿回來的食材下廚',
        text: '每位居民口味都不一樣，餵著餵著，就會發現她藏起來的秘密最愛。',
        image: '/works/between-the-pages/kitchen.webp',
      },
      {
        title: '出門・合照',
        lead: '便利商店、海邊、夜市，帶回旅行照片',
        text: '派她們出門去逛逛，帶回旅行照片；也可以打開相機，和她拍一張只屬於你們的合照。',
        image: '/works/between-the-pages/photo.webp',
      },
      {
        title: '世界之外，還有世界',
        lead: '一切從小湘開始，門後還有別的故事',
        text: '創始系列的小湘們：草莓、雨傘、夜貓、臺灣每個縣市、各種天氣和節日，一百多位各有各的小故事。翻過這一頁，第一扇被推開的門是異世・墨痕江湖，寡言的墨衣護衛聞止水和江湖裡各懷心事的人們，正在書頁的另一邊。',
        image: '/works/between-the-pages/worlds.webp',
      },
    ],
    closing: '她們，正在書頁之間等你。',
    en: {
      title: 'Between the Pages',
      subtitle: 'Life beyond the story',
      summary: 'Beyond the story, there is life. Hatch eggs, collect, set out on raids, cook, and take photos on outings with the residents who live between the pages. No download — just open it on your phone.',
      description: [
        'Between the Pages is a collect-and-raise mini-game that runs in your phone\'s browser. Beyond the story, there is life: every soul born of a pen stroke has a home of its own here.',
        'Keep an egg warm, fill it with energy, and welcome one resident after another. Send three of them out together on raids, cook with the ingredients they bring home, then let them wander off and return with travel photos. There is no need to learn everything at once — raise one egg first, and let the household grow lively in its own time.',
        'It all begins with Siang: more than a hundred Siangs, each with a temperament and a small story of her own. Turn the page, and behind the first door lies Otherworld: Inkmark Jianghu. No download needed — add it to your home screen and it works like any app.',
      ],
      tags: ['collecting', 'raising', 'hatching', 'raids', 'cooking', 'mini-game', 'PWA', 'game'],
      chapters: [
        {
          title: 'Hatch · Collect',
          lead: 'Raise one egg first, then welcome resident after resident',
          text: 'Keep an egg warm and fill it with energy, and the residents arrive one by one. The compendium keeps their stories, their affection, and the day the two of you met.',
        },
        {
          title: 'Raids',
          lead: 'Choose three residents and press on, chapter by chapter',
          text: 'Choose three residents, set out as a party and press on, chapter by chapter. Pairings whose affection is full may awaken hidden bonds.',
        },
        {
          title: 'Cooking',
          lead: 'Cook with the ingredients brought back from raids',
          text: 'Every resident has her own tastes. Keep feeding them, and you will find the secret favourite each one has been hiding.',
        },
        {
          title: 'Outings · Photos',
          lead: 'Convenience stores, the seaside, night markets — they come home with photos',
          text: 'Send them out to wander and they bring back travel photos; or open the camera and take a picture with her that belongs only to the two of you.',
        },
        {
          title: 'Worlds Beyond the World',
          lead: 'It all begins with Siang — and other stories wait behind the door',
          text: 'The founding series of Siangs: strawberries, umbrellas, night owls, every county and city in Taiwan, every kind of weather and festival — more than a hundred, each with a small story. Turn the page, and the first door pushed open is Otherworld: Inkmark Jianghu, where the taciturn ink-robed guard Wen Zhishui and a cast of wanderers with secrets of their own wait on the other side of the page.',
        },
      ],
      closing: 'They are waiting for you, between the pages.',
    },
    featured: false,
  },
  {
    id: 'frame-shuffle',
    code: 'MP-009',
    title: '偶然成像',
    subtitle: 'FRAME / SHUFFLE',
    category: 'digital-product',
    status: 'live',
    releaseDate: '2026-12-05',
    summary: '把畫面交給牌組。從十一套主題牌組、上千張卡裡抽出情境、關係、姿態與光影，組成能直接貼進生圖平台的中英文指令。',
    description: [
      '偶然成像是岔頁的視覺敘事抽卡工具。情境、關係、姿態、場景、鏡頭、光影⋯⋯每一類都是一副牌，抽出來的組合會變成一段可以直接複製到生圖平台的中英文指令。',
      '依角色人數自動切換獨幕、雙幕與群像（最多六人）；可以先指定關係和種族，也能鎖住喜歡的卡、單張重抽。打開種族 AU，每位角色會再多抽一張種族卡；偶爾還會翻出藏在牌堆裡的隱藏卡。',
      '十一套主題牌組從戀愛、日常、黑色電影到武俠與霓虹，總共超過一千張卡。免費使用，不用註冊，人物設定只存在自己的瀏覽器裡。',
    ],
    tags: ['抽卡', '生圖指令', '視覺敘事', 'AI 繪圖', '角色', '小工具', 'tool'],
    linkKey: 'frameShuffle',
    cover: null,
    motif: 'cards',
    ogImage: '/works/frame-shuffle/og.jpg',
    en: {
      title: 'Frame / Shuffle',
      subtitle: 'Images by chance',
      summary: 'Leave the frame to the deck. Draw situations, relationships, poses and light from eleven themed decks and over a thousand cards, and get a bilingual prompt ready to paste into any image generator.',
      description: [
        'Frame / Shuffle is a visual-storytelling card tool from Off-Page. Situation, relationship, pose, setting, camera, light — each is a deck of its own, and every draw becomes a Chinese–English prompt you can copy straight into an image generator.',
        'It switches between solo, duet and ensemble scenes (up to six characters) by how many people you bring. Pin a relationship or species in advance, lock the cards you like, and redraw any single card. Turn on Species AU and each character draws one more card; now and then a hidden card turns up from the deck.',
        'Eleven themed decks run from romance and everyday life to noir, wuxia and neon — more than a thousand cards in all. Free, no sign-up, and your character settings stay in your own browser.',
      ],
      tags: ['card draw', 'image prompts', 'visual storytelling', 'AI art', 'characters', 'tool'],
    },
    featured: false,
  },
  {
    id: 'knowledge-protocol',
    code: 'MP-010',
    title: '知識協定',
    subtitle: 'KNOWLEDGE PROTOCOL',
    category: 'knowledge',
    status: 'live',
    releaseDate: '2026-12-28',
    summary: '研究所裡的 AI 概念失控了。和失憶的機器「零」從頭學起，學會一個，就收容一個。零基礎也能玩的 AI 學習遊戲。',
    description: [
      '知識協定是一款用劇情學 AI 的網頁遊戲，內容對應 iPAS AI 應用規劃師初級。你在地下一樓醒來，角落的舊機器「零」被清空了記憶，和你一樣什麼都不懂，你們一層一層往上學。',
      '全部共 12 章、61 個觀念。每個觀念都先用生活情境讓你猜，聽懂之後換你教零，再拿剛學會的東西去收容幻覺體、過擬合體這些異常體。答題前要先選自己有多確定，越有把握，答對打得越重，答錯也傷得越重。',
      '學完三章會開放「下潛」，在七層隨機戰鬥裡收集模組、挑戰首領。想直接準備考試，也有刷題、錯題複習、知識圖譜和模擬考。題目都是原創練習題，非官方試題，與 iPAS 主辦單位無關。',
    ],
    tags: ['AI', 'iPAS', 'AI 應用規劃師', '學習', '證照', '刷題', '小遊戲', 'game'],
    linkKey: 'knowledgeProtocol',
    cover: null,
    motif: 'core',
    en: {
      title: 'Knowledge Protocol',
      subtitle: 'Learn it, contain it',
      summary: 'The AI concepts in the institute have broken loose. Start from nothing with Zero, a machine that has lost its memory, and contain each concept by learning it. An AI learning game for complete beginners.',
      description: [
        'Knowledge Protocol is a browser game that teaches AI through story, following the syllabus of Taiwan\'s entry-level iPAS AI Application Planner exam. You wake on the first basement floor beside Zero, an old machine whose memory has been wiped. It knows as little as you do, so the two of you learn your way through, floor by floor.',
        'There are 12 chapters and 61 concepts. Each one opens with an everyday situation and a guess; once it makes sense, you teach it back to Zero, then use it to contain anomalies such as Mirage and Overfit. Before every answer you choose how sure you are: the more certain, the harder you hit when right, and the more it hurts when wrong.',
        'Finishing three chapters opens the Dive: seven floors of randomised battles, with modules to collect and a boss to face. If you are here for the exam, there are also practice questions, mistake review, a knowledge map and mock exams. All questions are original practice material, not official ones, and the game is not affiliated with the iPAS organisers. Played in Traditional Chinese.',
      ],
      tags: ['AI', 'iPAS', 'learning', 'certification', 'practice questions', 'mini-game', 'game'],
    },
    featured: false,
  },
]

/** 依語言取出作品資料（英文版用 en 欄位覆蓋；章節圖片沿用原本的） */
export function localizeWork(work, lang) {
  if (!work || lang !== 'en' || !work.en) return work
  const { en } = work
  return {
    ...work,
    ...en,
    chapters: work.chapters?.map((c, i) => ({ ...c, ...(en.chapters?.[i] ?? {}) })),
  }
}

export function getWork(id) {
  return works.find((w) => w.id === id || w.aliases?.includes(id)) ?? null
}
