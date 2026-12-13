(() => {
  const entries = new Map(Object.entries({
  "Japanese Training Lab": "日语学习实验室",
  "Japanese training designed in Japan": "在日本设计的日语课程",
  "BY YUJI @ JAPAN": "由在日本的 YUJI 制作",
  "BY  YUJI  @  JAPAN": "由在日本的 YUJI 制作",
  "Watch Yuji on TikTok": "在 TikTok 上观看 YUJI",
  "Learn in the app": "在应用中学习",
  "Learn in App": "在应用中学习",
  "Start in app": "打开应用开始学习",
  "Continue in the app": "在应用中继续学习",
  "Assessment": "水平测试",
  "Courses": "课程",
  "All courses": "全部课程",
  "Share": "分享",
  "Method": "学习方法",
  "Community": "学习社区",
  "Find my starting point": "找到适合我的起点",
  "Find my starting level": "找到适合我的起始级别",
  "START LEARNING": "开始学习日语",
  "Find my level · 3 min": "测一测我的水平 · 3 分钟",
  "Choose a skill": "选择学习内容",
  "What do you want to practice?": "你想练习什么？",
  "Characters": "假名与汉字",
  "Words": "词汇",
  "Vocabulary": "词汇",
  "Kanji": "汉字",
  "Grammar": "语法",
  "Reading": "阅读",
  "Grammar & Reading": "语法与阅读",
  "Grammar &\\nReading": "语法与阅读",
  "Manga": "漫画",
  "Choose a level": "选择学习级别",
  "Foundation to JLPT N1": "从零基础到 JLPT N1",
  "Foundation": "零基础",
  "Hiragana": "平假名",
  "Katakana": "片假名",
  "Basic Words": "基础词汇",
  "Complete Hiragana Course": "平假名完整课程",
  "Complete Katakana Course": "片假名完整课程",
  "Basic Vocabulary": "基础词汇",
  "Foundation Grammar & Reading": "基础语法与阅读",
  "Foundation Manga": "基础漫画",
  "iPhone or Android": "支持 iPhone 和 Android",
  "NEW MANGA · JAPANESE READING": "新漫画 · 日语阅读",
  "When Lunch Becomes a Canvas": "把便当做成一幅画",
  "YUJI’s bento looks perfect—until the lid closes. Can he turn a small mistake into edible art?": "YUJI 的便当看起来完美无缺，直到盖上盒盖。他能把这个小失误变成一道可食用的艺术品吗？",
  "· Foundation · pre-N5": "· 零基础 · N5 入门前",
  "Read this manga →": "阅读这篇漫画 →",
  "READ THIS MANGA →": "阅读这篇漫画 →",
  "CHOOSE YOUR JAPANESE": "选择你的学习方向",
  "Where do you want Japanese to take you?": "你希望用日语做什么？",
  "STORIES": "故事",
  "Manga & Anime": "漫画与动画",
  "Explore Japan through stories": "从故事中认识日本",
  "CONNECTION": "交流",
  "Friends in Japan": "在日本交朋友",
  "Meet everyday Japan": "了解日本人的日常生活",
  "PLAY": "娱乐",
  "Games in Japanese": "用日语玩游戏",
  "Enter Japan through play": "通过游戏探索日本",
  "WORK": "工作",
  "Business in Japan": "在日本工作与经商",
  "Understand work and society": "了解日本职场和社会",
  "CULTURE · MYSTERY": "文化 · 怪谈",
  "Folklore & Yokai": "民间传说与妖怪",
  "Meet legends, ghosts and urban myths": "探索传说、幽灵和都市怪谈",
  "CULTURE · TASTE": "文化 · 美食",
  "Food & Traditions": "美食与传统",
  "Discover the stories behind the table": "了解餐桌背后的故事",
  "CULTURE · PLACES": "文化 · 旅行",
  "Travel & Japan": "日本旅行",
  "Find the Japan you want to see": "找到你想去看的日本",
  "Talk with Yuji": "和 YUJI 交流",
  "Talk on TikTok": "在 TikTok 上交流",
  "Talk on TikTok →": "在 TikTok 上交流 →",
  "Japanese with Yuji": "跟 YUJI 学日语",
  "SPEAK WITH A JAPANESE CREATOR": "和日本创作者练习口语",
  "Live Japanese on TikTok": "在 TikTok 直播中练习日语",
  "LEARN IN THE APP": "在应用中学习",
  "What will Japanese unlock for you?": "学会日语后，你想做什么？",
  "Picture the moment you understand.": "想象你第一次听懂的那一刻。",
  "Choose your reason. We will help you turn it into a level, a route and a small daily action.": "选一个学习目标，我们会帮你找到适合的级别、学习路线和每天能完成的小任务。",
  "Understand manga & anime in Japanese": "读懂日语漫画，看懂日语动画",
  "Follow nuance, humor and emotion without waiting for a translation.": "直接体会日语原文中的细微差别、幽默和情感。",
  "Make real friends in Japan": "在日本结交朋友",
  "Join the conversation and express who you are.": "加入对话，表达真实的自己。",
  "Play games in Japanese": "用日语玩游戏",
  "Explore the original words, voices and worlds.": "体验原版游戏的文字、配音和世界。",
  "Work and do business in Japanese": "用日语工作和开展业务",
  "Speak clearly with colleagues, clients and partners.": "与同事、客户和合作伙伴清楚地交流。",
  "A complete Japanese curriculum": "完整的日语课程",
  "Start anywhere. Go all the way to N1.": "从适合你的级别开始，一直学到 N1。",
  "Characters, kanji, vocabulary, grammar and reading are already connected in one route. Take the level check or open any level yourself.": "假名、汉字、词汇、语法和阅读都安排在同一条学习路线中。你可以先测水平，也可以直接选择级别。",
  "See every course": "查看全部课程",
  "Hiragana · Katakana · Basic words · Grammar": "平假名 · 片假名 · 基础词汇 · 语法",
  "Beginner kanji · Vocabulary · Grammar & reading": "初级汉字 · 词汇 · 语法与阅读",
  "Elementary everyday Japanese": "初级日常日语",
  "Independent intermediate Japanese": "能独立交流的中级日语",
  "Professional and academic Japanese": "职场与学术日语",
  "Advanced, nuanced Japanese": "能理解细微差别的高级日语",
  "Learn with Yuji @ Japan": "在日本跟 YUJI 学日语",
  "Learn with Yuji": "跟 YUJI 学日语",
  "Learn here. Then try it with Yuji.": "先在这里学习，再和 YUJI 一起练习。",
  "Yuji is a Japanese learning trainer in Japan and the creator of DraMap. Build words and confidence here, then join his TikTok conversations and try talking with Yuji using the Japanese you remember.": "YUJI 是在日本教授日语的老师，也是 DraMap 的创作者。先在这里积累词汇、建立信心，再到 TikTok 直播间试着用学过的日语和他交流。",
  "USE WHAT YOU LEARN": "把学到的日语用起来",
  "Talk with Yuji on TikTok": "在 TikTok 和 YUJI 交流",
  "Talk with Yuji on TikTok ↗": "在 TikTok 和 YUJI 交流 ↗",
  "Join the chat from Japan": "加入来自日本的直播聊天",
  "LEARN ON YOUR PHONE": "在手机上学习",
  "Start learning in the iPhone app": "用 iPhone 应用开始学习",
  "Continue these courses in DraMap": "在 DraMap 中继续这些课程",
  "Japanese is easier together": "一起学日语更轻松",
  "Invite a friend. Start the same free lesson.": "邀请朋友，一起开始同一堂免费课。",
  "Share Japanese Training Lab with someone who loves Japan. You can choose a level together, compare what you remember, then try the Japanese with Yuji on TikTok.": "把日语学习实验室分享给喜欢日本的朋友。一起选级别、交流学习成果，再去 TikTok 和 YUJI 练习日语。",
  "Share Japanese Training Lab ↗": "分享日语学习实验室 ↗",
  "No signup · Free practice · Foundation to JLPT N1": "无需注册 · 免费练习 · 零基础至 JLPT N1",
  "Japanese in the real world": "现实生活中的日语",
  "Learn the language. Keep discovering Japan.": "学习日语，继续探索日本。",
  "Yuji's two independent publications give your study a reason to continue: timeless culture and travel stories in Japan Unfolded, and current events explained in Japan Daily Brief.": "YUJI 的两份独立刊物陪你继续学习：Japan Unfolded 介绍日本文化与旅行，Japan Daily Brief 解读日本时事。",
  "CULTURE · TRAVEL · MANGA": "文化 · 旅行 · 漫画",
  "Explore Japan Unfolded ↗": "探索 Japan Unfolded ↗",
  "Long-form stories about the Japan behind the language.": "用长文了解日语背后的日本。",
  "NEWS · SOCIETY · CULTURE": "新闻 · 社会 · 文化",
  "Read Japan Daily Brief ↗": "阅读 Japan Daily Brief ↗",
  "Follow today's Japan, clearly explained in English.": "用浅显的英语了解今天的日本。",
  "Assess": "测评",
  "Identify the real bottleneck.": "找出真正的学习难点。",
  "Prescribe": "制定计划",
  "Choose the highest-value practice.": "选择最值得练习的内容。",
  "Train": "练习",
  "Repeat with focused feedback.": "根据反馈反复练习。",
  "Adjust": "调整",
  "Use results to plan what comes next.": "根据练习结果安排下一步。",
  "Today, not everything": "专注今天的学习",
  "Your plan selects a starting level, a short daily target and the single course that matters now.": "学习计划会帮你选定起始级别、简短的每日目标和当前最需要学的一门课。",
  "First training focus": "优先练习内容",
  "Start with your real bottleneck": "从真正的难点开始",
  "The placement test checks recognition from kana through N1 and turns the result into a direct course link.": "水平测试涵盖假名到 N1，测试结束后可以直接进入推荐课程。",
  "Build my plan": "制定我的计划",
  "Sound recognition": "辨音",
  "Hear a mora and choose the character.": "听一个音拍，选出对应的假名。",
  "Reading recall": "回想读音",
  "See the character and retrieve its sound.": "看到文字后，回想它的读音。",
  "Guided writing": "书写练习",
  "Trace the form after recognition is stable.": "熟悉字形后，再跟着范字描写。",
  "A complete route": "完整学习路线",
  "Each course has its own explanatory page. Training begins directly in the matching Unity course, without sending learners back to a large selection screen.": "每门课都有自己的介绍页，可以直接进入相应的互动练习。",
  "Open course": "打开课程",
  "Read the manga": "阅读漫画",
  "Read the school manga": "阅读校园漫画",
  "The training cycle": "学习循环",
  "Understand": "理解",
  "Retrieve": "回想",
  "Process": "识别",
  "Use": "运用",
  "Review": "复习",
  "Practice becomes an adventure.": "在冒险中练习日语。",
  "Community boards": "社区留言板",
  "Share an idea for Yuji’s TikTok LIVE or say hello. No account needed.": "可以给 YUJI 的 TikTok 直播提建议，也可以来打个招呼。无需注册。",
  "LIVE ideas": "直播建议",
  "Suggest something for the next walk.": "为下一次户外直播提个建议。",
  "Free chat": "自由聊天",
  "Meet other viewers in any language.": "可以用任何语言和其他观众交流。",
  "Chat in Japanese, at any level.": "无论水平如何，都可以试着用日语聊天。",
  "Share free lessons": "分享免费课程",
  "· Foundation through JLPT N1": "· 零基础至 JLPT N1",
  "Word list": "单词表",
  "Grammar guide": "语法指南",
  "Back to Training Lab": "返回学习首页",
  "Back to Japanese Training Lab": "返回日语学习实验室",
  "Japanese Training Lab home": "日语学习实验室首页",
  "Open navigation": "打开导航",
  "Today's 10-minute session": "今天的 10 分钟练习",
  "TODAY'S 10-MINUTE SESSION": "今天的 10 分钟练习",
  "Train one small step. Keep moving.": "每天练一点，继续进步。",
  "Finish & save": "结束并保存",
  "Your result will shape the next step.": "系统会根据练习结果安排下一步。",
  "If you cannot hear the audio, click the game screen once.": "如果听不到声音，请先点一下练习画面。",
  "The game uses the same portrait": "练习使用与应用相同的竖屏布局",
  "TODAY'S ONE NEXT STEP": "今天的下一步",
  "Today's plan": "今天的计划",
  "Start today's lesson →": "开始今天的课程 →",
  "Start now": "现在开始",
  "Choose when and where to start": "选择开始学习的时间和地点",
  "Choose when and where you will start": "选择开始学习的时间和地点",
  "Lesson Schedule": "课程安排",
  "Study plan": "学习计划",
  "Study habit": "学习习惯",
  "Study targets": "学习目标",
  "Edit study targets": "修改学习目标",
  "Edit schedule": "编辑日程",
  "Level check": "水平测试",
  "Future Goal": "学习目标",
  "CURRENT GOAL": "当前目标",
  "Choose your goal": "选择目标",
  "Tap to change →": "点此更改 →",
  "TAP TO CHANGE →": "点此更改 →",
  "Make this my goal": "设为我的目标",
  "Learning Japanese through RPG": "在角色扮演游戏中学日语",
  "Daily Japanese from Japan": "来自日本的每日一句",
  "Daily Japanese from Japan → TikTok": "来自日本的每日一句 → TikTok",
  "EXPLORE MORE JAPAN · NO GOAL REQUIRED": "探索更多日本文化 · 无需设置目标",
  "Games & Pop Culture": "游戏与流行文化",
  "Life & Connection": "生活与交流",
  "Work & Culture": "工作与文化",
  "Urban Legends & Yokai": "都市传说与妖怪",
  "Characters · Hiragana to N1 Kanji": "文字 · 平假名至 N1 汉字",
  "Words · Foundation to N1": "词汇 · 零基础至 N1",
  "Grammar & Reading · Foundation to N1": "语法与阅读 · 零基础至 N1",
  "Manga · Foundation to N1": "漫画 · 零基础至 N1",
  "Continue where you left off": "继续上次的学习",
  "Study on the web": "在网页上学习",
  "Open lesson on the web": "在网页上打开课程",
  "Close Japanese learning": "关闭日语学习",
  "Music and learning settings": "音乐与学习设置",
  "No answers recorded": "暂无答题记录",
  "Today · 0 answers": "今天 · 已答 0 题",
  "Start review": "开始复习",
  "Time to review": "该复习了",
  "Review one missed item": "复习一道错题",
  "Save": "保存",
  "Cancel": "取消",
  "Delete": "删除",
  "Done": "完成",
  "Close": "关闭",
  "Time": "时间",
  "No reminders": "无提醒",
  "Turn on": "开启",
  "Study reminders": "学习提醒",
  "Turn on study reminders?": "开启学习提醒吗？",
  "Any emoji (optional)": "自选表情符号（选填）",
  "Choose a lesson": "选择课程",
  "Edit lesson": "编辑课程",
  "Study place / situation": "学习地点或场景",
  "Minutes per day (3–180)": "每天学习分钟数（3–180）",
  "Days per week (1–7)": "每周学习天数（1–7）",
  "Save custom goal": "保存自定义目标",
  "Custom goal": "自定义目标",
  "Level check required": "请先完成水平测试",
  "Recommended for your goal and level": "根据你的目标和水平推荐",
  "Build your Japanese foundation": "打好日语基础",
  "From your first character to your first sentence": "从第一个假名学到第一句话",
  "Everyday Japanese": "日常日语",
  "Independent Japanese": "能独立交流的日语",
  "Follow natural conversations and connected texts": "听懂自然对话，读懂连贯文章",
  "Read and use complex Japanese accurately": "准确理解并使用复杂的日语",
  "Master context, implication and subtle expression": "掌握语境、言外之意和细微表达",
  "Loading manga…": "正在加载漫画…",
  "Manga unavailable": "暂时无法打开漫画",
  "YOUR CURRENT GOAL": "当前学习目标",
  "Hiragana · Katakana · Basic words · Grammar & reading": "平假名 · 片假名 · 基础词汇 · 语法与阅读",
  "Beginner kanji · Vocabulary · Grammar · Reading · Manga": "初级汉字 · 词汇 · 语法 · 阅读 · 漫画",
  "Keep your Japanese level, game XP and online battles connected to every lesson.": "每节课都与你的日语水平、游戏经验值和在线对战相连。",
  "Make Japanese friends": "结交日本朋友",
  "No planning needed. Your coach chose one course for today.": "学习助手已为你选好今天的课程。",
  "Starts today's recommended Japanese course": "开始今天推荐的日语课程",
  "START WITH ONE TAP  →": "点此开始 →",
  "TURN ON REMINDERS FOR THIS WEEK": "开启本周学习提醒",
  "Restart · 3 min": "重新开始 · 3 分钟",
  "Restart with just 3 minutes": "重新开始，只学 3 分钟",
  "Daily time goal reached": "已达到今天的学习时间目标",
  "Today's plan · Web": "今天的计划 · 网页版",
  "Open my study plan on the web": "在网页上打开我的学习计划",
  "Open study plan on the web": "在网页上打开学习计划",
  "WEB + DRAMAP · LAST 7 DAYS": "网页与 DraMap · 最近 7 天",
  "+ TAP TO ADD A LESSON": "＋点此添加课程",
  "+ ADD ANOTHER LESSON": "＋再添加一门课",
  "+ Add another lesson": "＋再添加一门课",
  "SAVE THIS LESSON": "保存课程",
  "SAVE THIS ROUTINE": "保存学习安排",
  "STUDY DAYS": "学习日",
  "LESSON": "课程",
  "Not Now": "暂不",
  "Turn On": "开启",
  "Reminders scheduled": "已设置提醒",
  "DraMap active days synced": "已同步 DraMap 学习天数",
  "MAKE STARTING AUTOMATIC": "养成按时学习的习惯",
  "TAP ANY DAY TO EDIT TIME · ICON · LESSONS": "点选日期，编辑时间、图标和课程",
  "TAP ANY DAY TO EDIT TIME · PLACE · LESSONS": "点选日期，编辑时间、地点和课程",
  "Tap to choose your routine": "点此选择学习安排",
  "TAP TO CHOOSE YOUR ROUTINE  →": "点此选择学习安排 →",
  "English": "英语",
  "Japanese": "日语",
  "Search basic words": "搜索基础词汇",
  "Search Japanese, romaji or English": "搜索日语、罗马字或英语",
  "APP CONTENT LIST": "应用课程内容",
  "Basic words list": "基础词汇表",
  "Current focus": "当前学习内容",
  "No words match this search.": "未找到符合条件的单词。",
  "All 345 foundational words used by the DraMap Basic Words course.": "DraMap 基础词汇课程收录的全部 345 个单词。",
  "Open the latest Japanese learning manga": "打开最新日语学习漫画",
  "Choose a Japanese skill": "选择日语学习内容",
  "Choose a Japanese level": "选择日语学习级别",
  "Loading…": "正在加载…",
  "Finish for today": "今天先学到这里",
  "Try again": "再试一次",
  "Continue": "继续",
  "Start over": "从头开始",
  "Read again": "再读一遍",
  "Back to courses": "返回课程列表",
  "Back to courses →": "返回课程列表 →",
  "START THIS COURSE": "开始课程",
  "Watch on TikTok": "在 TikTok 上观看",
  "N1 Vocabulary": "N1 词汇",
  "N1 Kanji": "N1 汉字",
  "N1 Grammar & Reading": "N1 语法与阅读",
  "N1 Manga": "N1 漫画",
  "N2 Vocabulary": "N2 词汇",
  "N2 Kanji": "N2 汉字",
  "N2 Grammar & Reading": "N2 语法与阅读",
  "N2 Manga": "N2 漫画",
  "N3 Vocabulary": "N3 词汇",
  "N3 Kanji": "N3 汉字",
  "N3 Grammar & Reading": "N3 语法与阅读",
  "N3 Manga": "N3 漫画",
  "N4 Vocabulary": "N4 词汇",
  "N4 Kanji": "N4 汉字",
  "N4 Grammar & Reading": "N4 语法与阅读",
  "N4 Manga": "N4 漫画",
  "N5 Vocabulary": "N5 词汇",
  "N5 Kanji": "N5 汉字",
  "N5 Grammar & Reading": "N5 语法与阅读",
  "N5 Manga": "N5 漫画",
  "Learn Japanese Free – Lessons & JLPT Practice | Japanese Training Lab": "免费学日语与练习 JLPT｜日语学习实验室",
  "FOUNDATION": "零基础",
  "UNITY": "互动练习",
  "FOUNDATION · AVAILABLE": "零基础 · 可学习",
  "FOUNDATION · NEW MANGA LESSON": "零基础 · 新漫画课程",
  "Sound, reading, contrast and guided writing in one deliberate sequence.": "按顺序练习辨音、读音、辨析和书写。",
  "Master loanword characters through sound, reading and guided writing.": "通过辨音、读音和描写掌握片假名。",
  "Learn 64 essential sentence patterns through examples, sentence building and controlled reading.": "通过例句、组句和阅读练习掌握 64 个基础句型。",
  "Read a simple Japanese food manga, switch to English whenever needed, and check your understanding.": "阅读简单的日本美食漫画，必要时切换英文版，再做题检验理解。",
  "Explore five surprising Japanese school routines in beginner Japanese, switch to English whenever needed, and answer two story questions.": "用初级日语了解日本学校的日常生活，必要时切换英文版，再回答阅读题。",
  "Read four original N4 manga—including Aka Manto—switch to English when needed, and complete eight story questions.": "阅读包括《红披风》在内的 N4 原创漫画，必要时切换英文版，再完成阅读题。",
  "Read an original Japanese manga, switch to English whenever needed, and answer two story questions.": "阅读日语原创漫画，必要时切换英文版，再回答阅读题。",
  "Read four N2 stories in order, switch to English at any time, and unlock each manga by answering correctly.": "按顺序阅读 N2 漫画，可随时切换英文版，答对题目后解锁下一篇。",
  "Read an original manga about tatemae and honne, switch to English, and answer two story questions.": "阅读关于场面话与心里话的原创漫画，可切换英文版，再回答两道阅读题。",
  "Lessons separate understanding from automatic processing. Knowing the answer is the start; retrieving it quickly and using it in context is the target.": "课程先帮助你理解，再练习快速回想和实际运用。知道答案只是起点，能在语境中用出来才是目标。",
  "Meet the sound, form, meaning or grammar in a clear context.": "在清楚的语境中认识声音、字形、词义和语法。",
  "Recall the same knowledge from more than one direction.": "从不同角度回想同一个知识点。",
  "Recognize it quickly inside speech and sentences.": "在口语和句子中快速识别。",
  "Apply it to a response, reading or practical task.": "把学到的内容用到回答、阅读或实际任务中。",
  "Return when memory needs effort, before it disappears.": "在还记得、但需要努力回想的时候复习。",
  "Use the website to understand your next priority, train it in Unity, then continue Japanese through quests and places in DraMap.": "先在网站找到学习重点，完成互动练习，再在 DraMap 中通过任务和探索继续学日语。",
  "A diagnostic-led Japanese learning system created by Yuji Shimizu.": "清水裕二制作的日语学习系统，根据测评结果安排学习。",
  "TODAY'S QUEST": "今天的练习",
  "Master": "通过",
  "grammar through": "真实例句掌握",
  "real sentences.": "日语语法。",
  "Connect vocabulary, kanji and grammar, then apply each pattern in focused reading practice.": "把词汇、汉字和语法结合起来，再在阅读中练习各个句型。",
  "CHOOSE A PATTERN": "选择句型",
  "View in guide": "在指南中查看",
  "Read in chunks": "按短语阅读",
  "Notice the job of each phrase instead of translating one word at a time.": "留意每个短语在句子里的作用，避免逐词翻译。",
  "Preparing your grammar quest…": "正在准备语法练习…",
  "The game uses the same portrait layout as the mobile app.": "练习采用与手机应用相同的竖屏布局。",
  "GRAMMAR FOCUS": "语法重点",
  "HOW IT WORKS": "用法说明",
  "Potential form": "可能形",
  "Use the potential form to express what someone can do.": "用可能形表达某人能够做什么。",
  "Meet the pattern, then retrieve it inside a complete sentence.": "先了解句型，再试着在完整句子中回想它。",
  "EXAMPLE IN CONTEXT": "语境中的例句",
  "Blue is a color.": "蓝色是一种颜色。",
  "One pattern at a time.": "一次学一个句型。",
  "Meaning, structure, context.": "理解意思、结构和语境。",
  "APP CONTENT GUIDE": "应用课程指南",
  "BASIC WORDS QUEST": "基础词汇练习",
  "Build your first": "从这里开始学习",
  "345 Japanese": "345 个日语",
  "words.": "基础词汇。",
  "Connect sound, image and meaning. Review each word in both directions until recall becomes automatic.": "把声音、图片和词义联系起来。从日语和词义两个方向复习，直到能自然回想。",
  "CHOOSE A CATEGORY": "选择类别",
  "All 345 words": "全部 345 个单词",
  "Listen before translating": "先听，再想意思",
  "Hear the Japanese sound, notice the image, then retrieve the meaning.": "先听日语发音，再看图回想词义。",
  "Preparing your word quest…": "正在准备词汇练习…",
  "WORD FOCUS": "词汇重点",
  "SOUND & MEANING": "发音与词义",
  "Say the word aloud, then connect it to its image and meaning.": "大声读出单词，再把发音和图片、词义联系起来。",
  "People": "人物",
  "QUICK CONNECTION": "联想记忆",
  "watashi · I / me": "watashi · 我",
  "One word at a time.": "一次学一个单词。",
  "Sound, image, meaning.": "发音、图像和词义。",
  "© DraMap / Learn Japanese": "© DraMap · 学习日语",
  "READ THE STORY": "阅读漫画",
  "Start with the Japanese edition.": "先读日文版。",
  "Read from the upper right toward the lower left.": "从右上角开始，读到左下角。",
  "Start the questions →": "开始答题 →",
  "▣ Read the manga again": "▣ 重读漫画",
  "YOUR PROGRESS": "学习进度",
  "READING IN CONTEXT": "语境阅读",
  "CULTURE IN CONTEXT": "文化背景",
  "Continue in DraMap": "在 DraMap 中继续学习",
  "Learn in app": "在应用中学习",
  "ALL COURSES": "全部课程",
  "JAPANESE WITH YUJI": "跟 YUJI 学日语",
  "TODAY’S ONE NEXT STEP": "今天的下一步",
  "TODAY COMPLETE · TALK WITH YUJI": "今日练习已完成 · 与 YUJI 交流",
  "Use your Japanese in a real conversation.": "在真实对话中用上学过的日语。",
  "Learn here. Talk with Yuji.": "先在这里学习，再和 YUJI 交流。",
  "LEARN JAPANESE FROM JAPAN": "跟在日本的老师学日语",
  "Free lessons · Real Japanese on TikTok": "免费课程 · 在 TikTok 练习地道日语",
  "Find my level": "测一测我的水平",
  "The Doll in the Box": "盒子里的人偶",
  "YUJI visits a temple to see a mermaid mummy. Then its shadow moves.": "YUJI 去寺院看人鱼木乃伊，没想到它的影子动了起来。",
  "Live more of your life in Japanese": "在日常生活中多用日语",
  "Turn Japanese from something you study into something you use.": "把学到的日语用到生活中。",
  "＋ Add another lesson": "＋再添加一门课",
  "Plan this day.": "安排这一天的学习",
  "Add as many lessons as you need. The first lesson appears on the week card.": "可以添加多门课。第一门会显示在周计划卡片上。",
  "What future do you want in Japanese?": "你希望用日语做什么？",
  "First, choose your goal": "先选择你的学习目标",
  "Understand manga & anime": "读懂漫画和动画",
  "Work and do business in Japan": "在日本工作与经商",
  "Another goal": "其他目标",
  "GOAL": "学习目标",
  "LEVEL CHECK": "水平测试",
  "YOUR STARTING PLAN": "你的入门学习计划",
  "Basic words and early grammar": "基础词汇与入门语法",
  "Everyday beginner Japanese": "初级日常日语",
  "Longer sentences and conversations": "较长的句子与对话",
  "Natural everyday expression": "自然的日常表达",
  "Work and news Japanese": "职场与新闻日语",
  "Advanced and nuanced Japanese": "高级日语与细微表达",
  "DraMap placement test": "DraMap 日语水平测试",
  "Now check what you can recognize.": "现在来测测你已经掌握的内容。",
  "Which character is 'a'?": "哪个假名读作 a？",
  "What does this mean?": "这是什么意思？",
  "What does this kanji mean?": "这个汉字是什么意思？",
  "What does this word mean?": "这个单词是什么意思？",
  "Choose the best expression": "请选择最合适的表达",
  "father": "父亲",
  "teacher": "老师",
  "school": "学校",
  "friend": "朋友",
  "mountain": "山",
  "river": "河流",
  "book": "书",
  "person": "人",
  "preparation": "准备",
  "promise": "约定",
  "explanation": "说明",
  "experience": "经验",
  "maintenance": "维持",
  "release": "释放",
  "criticism": "批评",
  "movement": "移动",
  "disturbance": "骚动",
  "silence": "沉默",
  "agreement": "协议",
  "custom": "习俗",
  "Mon": "周一",
  "Tue": "周二",
  "Wed": "周三",
  "Thu": "周四",
  "Fri": "周五",
  "Sat": "周六",
  "Sun": "周日",
  "MON": "周一",
  "TUE": "周二",
  "WED": "周三",
  "THU": "周四",
  "FRI": "周五",
  "SAT": "周六",
  "SUN": "周日",
  "Monday": "星期一",
  "Tuesday": "星期二",
  "Wednesday": "星期三",
  "Thursday": "星期四",
  "Friday": "星期五",
  "Saturday": "星期六",
  "Sunday": "星期日",
  "Choose a starting point": "选择起始级别",
  "Where should the check begin?": "你想从哪个级别开始测试？",
  "Choose the closest level. If it feels too hard, the check automatically moves down.": "选择最接近你当前水平的级别。如果题目太难，测试会自动降低难度。",
  "RECOMMENDED START": "推荐起点",
  "correct": "答对",
  "5-day plan": "五天学习计划",
  "created for this level": "已按此级别制定",
  "Saved": "已保存",
  "on this device": "在此设备上",
  "Review and edit my week": "查看并编辑本周计划",
  "Change each day, time or lesson": "调整日期、时间或课程",
  "Start my first session": "开始第一次练习",
  "Open this plan in DraMap": "在 DraMap 中打开计划",
  "Level, goal and weekly plan included": "包含级别、目标和周计划",
  "Build reliable beginner sentence processing with N5 grammar and reading.": "通过 N5 语法与阅读练习，打好理解基础句子的能力。",
  "Strengthen connected sentences and elementary reading speed.": "练习理解连贯的句子，提高初级阅读速度。",
  "Bridge into intermediate Japanese with faster grammar recognition.": "提高识别语法的速度，过渡到中级日语。",
  "Train upper-intermediate accuracy and detailed reading.": "提高中高级日语的准确性，练习精读。",
  "Practice advanced vocabulary and nuanced sentence comprehension.": "练习高级词汇，理解句子中的细微差别。",
  "This manga could not be loaded.": "漫画加载失败。",
  "＋ TAP TO ADD A LESSON": "＋点此添加课程",
  "Understand manga and anime in Japanese": "读懂日语漫画，看懂日语动画",
  "TARGETED REVIEW": "专项复习",
  "Review this course.": "复习这门课程。",
  "Resume regular study": "继续常规学习",
  "Finding your saved position…": "正在查找上次保存的位置…",
  "Pick up from the same part of this course.": "从上次的位置继续本课程。",
  "Your saved position could not be opened. You can still study this course.": "无法打开已保存的位置，你仍可以学习这门课程。",
  "← Review queue": "← 返回复习队列",
  "TODAY'S PARTIAL RESULT": "今日阶段性结果",
  "TODAY'S RESULT": "今日学习结果",
  "Hard": "困难",
  "Review in 10 min": "10 分钟后复习",
  "10 MIN": "10 分钟",
  "Your review queue is clear for today.": "今天的复习已全部完成。",
  "Continue one more round": "再练一轮",
  "Remember it when you need it": "需要时就能想起来",
  "Review Japanese at the right time.": "在合适的时间复习日语。",
  "COMING UP": "即将复习",
  "Due now": "现在可复习",
  "Course checkpoint": "课程检查点",
  "Review on web →": "在网页上复习 →",
  "Open in DraMap": "在 DraMap 中打开",
  "Nothing is due yet": "暂时没有到期的复习",
  "DO THESE FIRST": "优先复习",
  "YOUR REVIEW QUEUE IS READY": "复习队列已准备好",
  "Finish one short lesson to start the cycle.": "完成一节短课，开启复习循环。",
  "Build your review schedule": "制定复习计划",
  "Use my goal": "使用我的目标",
  "YOUR WEEK + ROUTINE": "本周计划与学习习惯",
  "Each weekday repeats next week until you change it.": "每天的安排会按周重复，可以随时修改。",
  "+ PLAN": "＋ 添加计划",
  "YOUR NEXT 7 DAYS": "未来 7 天",
  "See the full route →": "查看完整学习路线 →",
  "Weekly rhythm complete": "本周学习安排已完成",
  "Start on Web": "在网页上开始",
  "Lesson icon": "课程图标",
  "Trace it": "沿着范字描写",
  "Great work!": "做得好！",
  "Which Japanese word?": "请选择对应的日语单词。",
  "Correct!": "答对了！",
  "TODAY'S GOAL REACHED": "今日目标已达成",
  "3-MINUTE START": "开始 3 分钟练习",
  "WATCH & LEARN": "看视频学日语",
  "Japanese from Japan": "在日本学日语",
  "Continue today’s lesson": "继续今天的课程",
  "Talk with Yuji or learn in the app": "跟 YUJI 交流或在应用中学习",
  "No grammar patterns match this search.": "未找到匹配的句型。",
  "Search pattern, example or English explanation": "搜索句型、例句或中文说明",
  "PATTERN": "句型",
  "N4 grammar content could not be loaded.": "N4 语法教材加载失败。"
}));
  const koreanEntries = new Map(Object.entries({
    "Japanese Training Lab":"일본어 학습 연구소","Japanese training designed in Japan":"일본에서 만든 일본어 학습",
    "BY YUJI @ JAPAN":"일본의 YUJI 제작","Assessment":"레벨 체크","Courses":"강좌","All courses":"전체 강좌",
    "Method":"학습 방법","Community":"학습 커뮤니티","Learn in the app":"앱에서 학습","Learn in App":"앱에서 학습",
    "Start in app":"앱에서 시작","Continue in the app":"앱에서 계속","START LEARNING":"일본어 학습 시작",
    "Learn here. Talk with Yuji.":"여기서 배우고, 유우지와 이야기해 보세요.",
    "LEARN JAPANESE FROM JAPAN":"일본에서 전하는 일본어 학습",
    "Free lessons · Real Japanese on TikTok":"무료 강좌 · TikTok에서 만나는 생생한 일본어",
    "Find my level":"내 레벨 확인하기","Find my level · 3 min":"3분 만에 내 레벨 확인하기",
    "NEW MANGA · JAPANESE READING":"새 만화 · 일본어 독해",
    "The Doll in the Box":"상자 속 인형",
    "YUJI visits a temple to see a mermaid mummy. Then its shadow moves.":"유우지는 인어 미라를 보러 절에 갔어요. 그때 미라의 그림자가 움직였어요.",
    "Open the latest Japanese learning manga":"최신 일본어 학습 만화 열기","Read this manga →":"이 만화 읽기 →",
    "Find my starting point":"나에게 맞는 시작점 찾기","Find my starting level":"시작 레벨 찾기","Choose a skill":"학습 내용 선택",
    "What do you want to practice?":"무엇을 연습할까요?","Characters":"문자","Words":"단어","Vocabulary":"어휘","Kanji":"한자",
    "Grammar":"문법","Reading":"독해","Grammar & Reading":"문법·독해","Grammar &\nReading":"문법·독해","Manga":"만화",
    "Choose a level":"레벨 선택","Foundation to JLPT N1":"기초부터 JLPT N1까지","Foundation":"기초","Hiragana":"히라가나",
    "Katakana":"가타카나","Basic Words":"기초 어휘","Basic Vocabulary":"기초 어휘","Foundation Grammar & Reading":"기초 문법·독해",
    "Word list":"단어 목록","Grammar guide":"문법 가이드","Open course":"강좌 열기","Read the manga":"만화 읽기",
    "Choose a word category":"단어 분류 선택",
    "DraMap basic Japanese words learning game":"DraMap 일본어 기초 어휘 연습",
    "DraMap N5 Japanese vocabulary learning game":"DraMap N5 일본어 어휘 연습",
    "DraMap N4 Japanese vocabulary learning game":"DraMap N4 일본어 어휘 연습",
    "DraMap N5 Kanji learning game":"DraMap N5 한자 연습",
    "DraMap Hiragana learning game":"DraMap 히라가나 연습",
    "DraMap Katakana learning game":"DraMap 가타카나 연습",
    "DraMap basic Japanese grammar and reading game":"DraMap 기초 일본어 문법·독해 연습",
    "All 345 foundational words used by the DraMap Basic Words course.":"DraMap 기초 어휘 과정에서 배우는 단어 345개를 모두 볼 수 있어요.",
    "GRAMMAR & READING QUEST":"문법·독해 연습","TODAY'S QUEST":"오늘의 학습",
    "N5 GRAMMAR & READING QUEST":"N5 문법·독해 연습","N5 GRAMMAR":"N5 문법",
    "N4 GRAMMAR & READING QUEST":"N4 문법·독해 연습","N4 GRAMMAR":"N4 문법",
    "N4 grammar guide":"N4 문법 가이드",
    "All 88 grammar patterns used by the DraMap N4 Grammar & Reading course.":"DraMap N4 문법·독해 과정의 문형 88개를 모두 볼 수 있어요.",
    "N4 Japanese grammar and reading game":"N4 일본어 문법·독해 연습",
    "DraMap N4 Japanese grammar and reading game":"DraMap N4 일본어 문법·독해 연습",
    "N4 grammar content could not be loaded.":"N4 문법 자료를 불러오지 못했습니다.",
    "N5 grammar guide":"N5 문법 가이드",
    "All 37 grammar patterns used by the DraMap N5 Grammar & Reading course.":"DraMap N5 문법·독해 과정의 문형 37개를 모두 볼 수 있어요.",
    "Connect vocabulary, kanji and grammar, then apply each pattern in focused reading practice.":"어휘·한자·문법을 연결해 익히고, 독해 연습에서 문형을 활용해 보세요.",
    "N5 Japanese grammar and reading game":"N5 일본어 문법·독해 연습",
    "DraMap N5 Japanese grammar and reading game":"DraMap N5 일본어 문법·독해 연습",
    "N5 grammar content could not be loaded.":"N5 문법 자료를 불러오지 못했습니다.",
    "Learn each pattern, hear it in context, then build and read the sentence for yourself.":"문형을 익히고 문장 속에서 들어 보세요. 그다음 직접 문장을 만들고 읽어 보세요.",
    "CHOOSE A PATTERN":"문형 선택","Choose a grammar pattern":"문형 선택",
    "Move between grammar patterns":"다른 문형 보기","Previous pattern":"이전 문형","Next pattern":"다음 문형",
    "View in guide":"가이드에서 보기","Read in chunks":"구절 단위로 읽기",
    "Notice the job of each phrase instead of translating one word at a time.":"단어를 하나씩 옮기기보다 구절마다 어떤 역할을 하는지 살펴보세요.",
    "Preparing your grammar quest…":"문법 연습을 준비하고 있어요…","GRAMMAR FOCUS":"핵심 문형",
    "The game uses the same portrait layout as the mobile app.":"모바일 앱과 같은 세로 화면으로 학습합니다.",
    "HOW IT WORKS":"문형 설명","EXAMPLE IN CONTEXT":"예문","FOUNDATION GRAMMAR":"기초 문법",
    "Meet the pattern, then retrieve it inside a complete sentence.":"문형을 익힌 뒤 완성된 문장 속에서 떠올려 보세요.",
    "APP CONTENT GUIDE":"앱 학습 가이드","Basic grammar guide":"기초 문법 가이드",
    "All 64 sentence patterns used by the DraMap foundation grammar course.":"DraMap 기초 문법 과정의 문형 64개를 모두 볼 수 있어요.",
    "Close grammar guide":"문법 가이드 닫기","Current focus":"현재 문형",
    "Search pattern, example or English explanation":"문형, 예문 또는 영어 설명 검색",
    "Search grammar patterns":"문형 검색","No grammar patterns match this search.":"검색 결과가 없습니다.",
    "Grammar content could not be loaded.":"문법 자료를 불러오지 못했습니다.",
    "If you cannot hear the audio, click the game screen once.":"소리가 들리지 않으면 학습 화면을 한 번 눌러 주세요.",
    "BASIC WORDS QUEST":"기초 어휘 연습","Back to Training Lab":"학습 홈으로","Back to Japanese Training Lab":"일본어 학습 홈으로",
    "Japanese Training Lab home":"일본어 학습 홈","No words match this search.":"검색 결과가 없습니다.",
    "Today's 10-minute session":"오늘의 10분 학습","TODAY'S 10-MINUTE SESSION":"오늘의 10분 학습","Finish & save":"마치고 저장",
    "Start now":"지금 시작","Today's plan":"오늘의 계획","Start today's lesson →":"오늘의 학습 시작 →","Lesson Schedule":"학습 일정",
    "Study plan":"학습 계획","Study habit":"학습 습관","Study targets":"학습 목표","Edit schedule":"일정 편집","Level check":"레벨 체크",
    "Choose your goal":"목표 선택","Current goal":"현재 목표","CURRENT GOAL":"현재 목표","Make this my goal":"이 목표로 설정",
    "Continue where you left off":"이어서 학습","Study on the web":"웹에서 학습","Open lesson on the web":"웹에서 강좌 열기",
    "No answers recorded":"답안 기록 없음","Start review":"복습 시작","Time to review":"복습할 시간이에요","Review":"복습",
    "Course checkpoint":"강좌 복습","Practice item":"연습 문제",
    "Review on web →":"웹에서 복습 →","Review this in DraMap":"DraMap에서 이 문제 복습",
    "Open in DraMap":"DraMap에서 열기","SPACED REVIEW COACH":"간격 복습",
    "Nothing is due yet":"지금 복습할 문제가 없어요","READY":"복습 가능",
    "DO THESE FIRST":"먼저 복습할 문제","Review queue clear":"복습을 모두 마쳤어요",
    "Keep the habit easy today.":"오늘도 부담 없이 학습을 이어 가세요.",
    "Start at the top. The shortest overdue memory comes first.":"목록 위에서부터 복습하세요.",
    "YOUR REVIEW QUEUE IS READY":"복습을 시작할 준비가 됐어요",
    "Finish one short lesson to start the cycle.":"짧은 강좌를 하나 마치면 복습을 시작할 수 있어요.",
    "Build your review schedule":"복습 일정 만들기","Start assessment":"레벨 체크 시작",
    "Save":"저장","Cancel":"취소","Delete":"삭제","Done":"완료","Close":"닫기","Clear":"지우기","Time":"시간",
    "Choose a lesson":"강좌 선택","Edit lesson":"강좌 편집","Custom goal":"직접 입력한 목표","Save custom goal":"목표 저장",
    "Monday":"월요일","Tuesday":"화요일","Wednesday":"수요일","Thursday":"목요일","Friday":"금요일","Saturday":"토요일","Sunday":"일요일",
    "Choose a starting point":"시작 레벨 선택","Where should the check begin?":"어느 레벨부터 확인할까요?","RECOMMENDED START":"추천 시작점",
    "correct":"정답","Saved":"저장됨","on this device":"이 기기에","This manga could not be loaded.":"만화를 불러오지 못했습니다.",
    "Trace it":"따라 쓰세요","Write it":"직접 써 보세요","Finished writing":"쓰기를 마쳤어요","Again":"다시","Continue":"계속",
    "Great work!":"잘했어요!","Nice work!":"잘했어요!","Position":"진행률","What does it mean?":"무슨 뜻일까요?",
    "Which Japanese word?":"어떤 일본어 단어일까요?","Choose the Japanese word":"해당하는 일본어 단어를 고르세요.",
    "What does this kanji mean?":"이 한자는 무슨 뜻일까요?","Which kanji?":"해당하는 한자를 고르세요.",
    "Correct!":"정답이에요!","See the correct answer.":"정답을 확인하세요.","Try again":"다시 시도"
  }));
  const key = "dramap.studyLanguage";
  function studyLanguage() {
    try { const value=localStorage.getItem(key); return value === "zh-CN" || value === "ko-KR" ? value : "en"; } catch { return "en"; }
  }
  const language = studyLanguage(), chinese = language === "zh-CN", korean = language === "ko-KR";
  const activeEntries = korean ? koreanEntries : entries;
  function restoreLanguage() {
    if (studyLanguage() !== language) location.reload();
    else if (chinese || korean) localize(document.body);
  }
  window.addEventListener("pageshow", restoreLanguage);
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) restoreLanguage();
  });
  function mountLanguagePicker() {
    const button = document.querySelector("#study-language, #basic-study-language");
    const host = document.querySelector(".site-header .header-actions") ||
      document.querySelector(".site-header nav, header");
    if (!button && !host) return;
    const picker = document.createElement("select");
    picker.id = button?.id || "study-language";
    picker.className = button?.className || "chart-open";
    picker.setAttribute("aria-label", korean ? "학습 언어" : chinese ? "学习语言" : "Study language");
    for (const [value, label] of [["en", "English"], ["zh-CN", "中文"], ["ko-KR", "한국어"]]) {
      const option = new Option(label, value);
      option.lang = value;
      picker.add(option);
    }
    picker.value = language;
    picker.addEventListener("change", () => {
      try {
        localStorage.setItem(key, picker.value);
        location.reload();
      } catch {
        picker.value = language;
        alert(korean ? "이 브라우저에 언어 설정을 저장할 수 없습니다." : chinese ? "当前浏览器无法保存语言设置。" : "This browser could not save the language setting.");
      }
    });
    if (button) button.replaceWith(picker);
    else host.append(picker);
  }
  mountLanguagePicker();
  if (!chinese && !korean) return;
  document.documentElement.lang = language;
  const excluded = "script, style, noscript, svg, textarea, [contenteditable], [data-study-language], #study-language, #basic-study-language";
  function translate(value) {
    const normalized = value.trim().replace(/\s+/g, " ");
    if (/^(?:[+＋]\s*)?tap to add a lesson$/i.test(normalized)) return korean ? "＋ 눌러서 강좌 추가" : "＋点此添加课程";
    const exact = activeEntries.get(normalized);
    if (exact) return value.replace(/^(\s*)[\s\S]*?(\s*)$/, (_, before, after) => before + exact + after);
    if (korean) {
      let match = normalized.match(/^(\d+):(\d{2}) of (\d+) min$/);
      if (match) return `목표 ${match[3]}분 중 ${match[1]}분 ${match[2]}초 학습`;
      match = normalized.match(/^All (?:· )?(\d+)(?: words)?$/);
      if (match) return `전체 · ${match[1]}개`;
      match = normalized.match(/^(\d+) words?$/);
      if (match) return `단어 ${match[1]}개`;
      match = normalized.match(/^(\d+) reviews? left today$/);
      if (match) return `오늘 남은 복습 ${match[1]}개`;
      match = normalized.match(/^(\d+) reviews? (?:is|are) ready now$/);
      if (match) return `지금 복습할 문제 ${match[1]}개`;
      match = normalized.match(/^(\d+) due$/);
      if (match) return `복습할 문제 ${match[1]}개`;
      match = normalized.match(/^(.+) · (\d+) miss(?:es)?$/);
      if (match) return `${activeEntries.get(match[1]) || match[1]} · 오답 ${match[2]}회`;
      match = normalized.match(/^(\d+)% complete · Start$/);
      if (match) return `${match[1]}% 완료 · 시작`;
      match = normalized.match(/^(\d+)s$/);
      if (match) return `${match[1]}초`;
      match = normalized.match(/^PATTERN (\d+)(?: \/ (\d+))?$/);
      if (match) return match[2] ? `문형 ${match[1]} / ${match[2]}` : `문형 ${match[1]}`;
      match = normalized.match(/^(\d+) patterns?$/);
      if (match) return `문형 ${match[1]}개`;
      match = normalized.match(/^(\d+)\/(\d+) active days this week$/);
      if (match) return `이번 주 학습 ${match[1]}/${match[2]}일`;
      match = normalized.match(/^(\d+)\/(\d+) days · about (\d+) min left(?: · DraMap active days synced)?$/);
      if (match) return `학습 ${match[1]}/${match[2]}일 · 약 ${match[3]}분 남음` +
        (normalized.endsWith("synced") ? " · DraMap 학습 기록 동기화됨" : "");
      match = normalized.match(/^(.+) · REPEATS WEEKLY$/i);
      if (match && activeEntries.has(match[1])) return `${activeEntries.get(match[1])} · 매주 반복`;
      match = normalized.match(/^Save (.+)$/);
      if (match && activeEntries.has(match[1])) return `${activeEntries.get(match[1])} 계획 저장`;
      match = normalized.match(/^(.*?\d{1,2}:\d{2}) · (.+)$/);
      if (match && activeEntries.has(match[2])) return `${match[1]} · ${activeEntries.get(match[2])}`;
      return value;
    }
    let match = normalized.match(/^(\d+:\d{2}) of (\d+) min( · goal reached)?$/);
    if (match) return `已练习 ${match[1]}，目标 ${match[2]} 分钟` + (match[3] ? " · 已达成目标" : "");
    match = normalized.match(/^(\d+)% complete · Start$/);
    if (match) return `已完成 ${match[1]}% · 开始`;
    match = normalized.match(/^JLPT (N[1-5]) · (AVAILABLE|NEW MANGA LESSON|MANGA COLLECTION)$/);
    if (match) return `JLPT ${match[1]} · ${{AVAILABLE: "可学习", "NEW MANGA LESSON": "新漫画课程", "MANGA COLLECTION": "漫画合集"}[match[2]]}`;
    match = normalized.match(/^Learn all ([\d,]+) (vocabulary items|characters|grammar patterns) used in the app/);
    if (match) return `学习应用课程中的全部 ${match[1]} ${{"vocabulary items": "个词汇", characters: "个汉字", "grammar patterns": "个语法句型"}[match[2]]}，并通过练习巩固。`;
    match = normalized.match(/^([\d,]+) (patterns|words|kanji|items)$/);
    if (match) return `${match[1]} ${{patterns: "个句型", words: "个单词", kanji: "个汉字", items: "项"}[match[2]]}`;
    match = normalized.match(/^PATTERN (\d+) \/ (\d+)$/);
    if (match) return `句型 ${match[1]} / ${match[2]}`;
    match = normalized.match(/^(N[1-5]) (GRAMMAR(?: & READING QUEST)?|grammar guide|VOCABULARY QUEST|KANJI QUEST)$/);
    if (match) return `${match[1]} ${{"GRAMMAR":"语法", "GRAMMAR & READING QUEST":"语法与阅读练习", "grammar guide":"语法指南", "VOCABULARY QUEST":"词汇练习", "KANJI QUEST":"汉字练习"}[match[2]]}`;
    match = normalized.match(/^All ([\d,]+) grammar patterns used by the DraMap (N[1-5]) Grammar & Reading course\.$/);
    if (match) return `DraMap ${match[2]} 语法与阅读课程收录的全部 ${match[1]} 个句型。`;
    match = normalized.match(/^JLPT (N[1-5]) Grammar Practice – ([\d,]+) Patterns \| Japanese Training Lab$/);
    if (match) return `JLPT ${match[1]} 语法练习 · ${match[2]} 个句型｜日语学习实验室`;
    match = normalized.match(/^(\d+) reviews? left today$/);
    if (match) return `今天还有 ${match[1]} 道复习题`;
    match = normalized.match(/^(\d+)\/(\d+) active days this week$/);
    if (match) return `本周已学习 ${match[1]}/${match[2]} 天`;
    match = normalized.match(/^(\d+)\/(\d+) days · about (\d+) min left(?: · DraMap active days synced)?$/);
    if (match) return `已学习 ${match[1]}/${match[2]} 天 · 还差约 ${match[3]} 分钟` +
      (normalized.endsWith("synced") ? " · 已同步 DraMap 学习天数" : "");
    match = normalized.match(/^(.*\d{1,2}:\d{2} · )(.+)$/);
    if (match && activeEntries.has(match[2])) return match[1] + activeEntries.get(match[2]);
    match = normalized.match(/^(\w+) · REPEATS WEEKLY$/);
    if (match) return korean ? `${activeEntries.get(match[1]) || match[1]} · 매주 반복` : `${activeEntries.get(match[1]) || match[1]} · 每周重复`;
    match = normalized.match(/^Save (Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)$/);
    if (match) return korean ? `${activeEntries.get(match[1])} 계획 저장` : `保存${activeEntries.get(match[1])}的计划`;
    match = normalized.match(/^QUESTION (\d+) OF (\d+) · (.+)$/);
    if (match) return korean ? `${match[1]} / ${match[2]}번 문제 · ${activeEntries.get(match[3]) || match[3]}` : `第 ${match[1]} 题，共 ${match[2]} 题 · ${activeEntries.get(match[3]) || match[3]}`;
    match = normalized.match(/^Start at (.+)$/);
    if (match) return `从${entries.get(match[1]) || match[1]}开始`;
    match = normalized.match(/^The check begins at (.+)\. Correct answers can move up; difficulty moves the check down\. Each question has a 20-second limit\.$/);
    if (match) return `测试从${entries.get(match[1]) || match[1]}开始。答对后可能提高难度，遇到困难则降低难度。每题限时 20 秒。`;
    match = normalized.match(/^(\d+)s$/);
    if (match) return `${match[1]} 秒`;
    match = normalized.match(/^(.*?\d{1,2}:\d{2}) · (.+)$/);
    if (match && activeEntries.has(match[2])) return `${match[1]} · ${activeEntries.get(match[2])}`;
    match = normalized.match(/^(.+) · REPEATS WEEKLY$/);
    if (match && activeEntries.has(match[1])) return `${activeEntries.get(match[1])} · ${korean ? "매주 반복" : "每周重复"}`;
    match = normalized.match(/^Save (.+)$/);
    if (match && activeEntries.has(match[1])) return korean ? `${activeEntries.get(match[1])} 계획 저장` : `保存${activeEntries.get(match[1])}的计划`;
    match = normalized.match(/^(\d+)-minute plan$/);
    if (match) return `${match[1]} 分钟学习计划`;
    return value;
  }
  function localize(node) {
    const element = node.nodeType === Node.TEXT_NODE ? node.parentElement : node;
    if (!element || element.closest(excluded)) return;
    if (node.nodeType === Node.TEXT_NODE) {
      const translated = translate(node.data);
      if (translated !== node.data) {
        if (element.tagName === "OPTION" && !element.hasAttribute("value")) element.value = element.value;
        node.data = translated;
      }
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    for (const label of [node, ...node.querySelectorAll("[aria-label], [placeholder], img[alt]")]) {
      if (label.closest(excluded)) continue;
      for (const attr of ["aria-label", "placeholder", "alt"]) {
        const value = label.getAttribute(attr);
        if (value) label.setAttribute(attr, translate(value));
      }
    }
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) localize(walker.currentNode);
  }
  localize(document.body);
  document.title = translate(document.title);
  new MutationObserver(records => {
    for (const record of records) {
      if (record.type === "characterData") localize(record.target);
      else for (const node of record.addedNodes) localize(node);
    }
  }).observe(document.body, {subtree: true, childList: true, characterData: true});
})();
