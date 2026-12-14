(function(){
  var root=document.querySelector('[data-manga-app]');if(!root)return;
  var firebase='https://firebasestorage.googleapis.com/v0/b/poketquest-3a73d.firebasestorage.app/o/japaneseLearning%2Fmanga%2Fn2%2F';
  var stories=[
    {slug:'hanako-san',ko:{"title":"하나코 씨: 세 번의 노크","notes":"어휘: 呼ぶ(부르다), 言い伝え(전설)","speech":"부르다, 전설","questions":[{"q":"만화에서 하나코 씨는 보통 어디에서 불러내나요?","c":["학교 정문","학교 화장실의 세 번째 칸","도서관 안","기차역 승강장"],"e":"널리 알려진 이야기에서는 학교 화장실 세 번째 칸의 문을 두드려 하나코 씨를 불러요."},{"q":"하나코 씨 이야기의 세부 내용은 왜 조금씩 다른가요?","c":["학교와 지역마다 이야기가 다르게 전해져서","신문 한 곳에서 해마다 내용을 바꿔서","선생님들이 모든 이야기를 써서","귀신이 자기 이름을 잊어서"],"e":"여러 학교와 지역에서 세대를 거쳐 아이들이 이야기를 전하면서 내용이 조금씩 달라졌어요."}]},zh:{"title": "花子：三声敲门", "notes": "词汇：呼ぶ（呼唤）、言い伝え（传说）", "speech": "呼唤；传说。", "questions": [{"q": "漫画里，人们通常在哪里呼唤花子？", "c": ["学校门口", "学校厕所的第三个隔间", "图书馆里", "车站站台上"], "e": "常见的版本里，人们会敲学校厕所第三个隔间的门来呼唤花子。"}, {"q": "为什么花子的故事有不同的版本？", "c": ["不同学校和地区的人会重新讲述这个故事", "一家报社每年都会改写故事", "每个版本都是老师写的", "花子忘了自己的名字"], "e": "不同地区、不同时代的孩子在转述这个传说时，会改变一些细节。"}]},title:'Hanako-san: Three Knocks',rail:'Follow the changing rules of Japan’s most famous school ghost.',hint:'Read from the upper right toward the lower left, following the numbered guide.',alt:'An N2 Japanese learning manga about Hanako-san',questions:[
      {q:'Where is Hanako-san usually called in the manga?',c:['At the school gate','In the third stall of a school restroom','Inside the library','On a train platform'],a:1,e:'The familiar version calls Hanako-san by knocking at the third stall of a school restroom.'},
      {q:'Why does Hanako-san’s story have different details?',c:['The story is retold in different schools and places','One newspaper changes it every year','Teachers write every version','The ghost forgets her name'],a:0,e:'The legend changes as children retell it in different schools, regions, and generations.'}
    ]},
    {slug:'tama-cat-stationmaster',ko:{"title":"고양이 역장 다마","notes":"어휘: 駅長(역장), 観光客(관광객)","speech":"역장, 관광객","questions":[{"q":"다마는 공식적으로 어떤 직책을 맡았나요?","c":["기관사","역장","검표원","시장"],"e":"다마는 기시역의 역장으로 정식 임명됐어요."},{"q":"기시가와선이 계속 운행할 수 있었던 이유는 무엇인가요?","c":["다마 혼자 철도를 고쳤어요","다마를 중심으로 관광객이 모이고 지역 주민이 힘을 보탰어요","모든 열차가 무료가 됐어요","역이 도쿄로 옮겨 갔어요"],"e":"다마가 노선의 상징이 되었고, 관광객과 철도 직원, 지역 주민이 함께 노선을 지탱했어요."}]},zh:{"title": "小玉猫站长", "notes": "词汇：駅長（站长）、観光客（游客）", "speech": "站长；游客。", "questions": [{"q": "小玉被正式任命担任什么职务？", "c": ["列车司机", "站长", "检票员", "市长"], "e": "小玉被正式任命为贵志站的站长。"}, {"q": "什么让贵志川线得以继续运营？", "c": ["小玉独自修好了铁路", "小玉吸引了游客，也凝聚了当地居民的支持", "所有列车都免费了", "车站搬到了东京"], "e": "小玉成了这条线路的象征，游客、铁路员工和当地居民共同支持了它的运营。"}]},ext:'webp',title:'Tama: The Cat Stationmaster',rail:'Look beyond the cap to the people and railway it came to represent.',hint:'Read from the upper right toward the lower left, following the numbered guide.',alt:'An N2 Japanese learning manga about Tama the cat stationmaster',questions:[
      {q:'What official job was Tama given?',c:['Train driver','Stationmaster','Ticket inspector','Mayor'],a:1,e:'Tama was officially appointed stationmaster of Kishi Station.'},
      {q:'What helped the Kishigawa Line continue?',c:['Tama alone repaired the railway','Visitors and community support gathered around Tama','Every train became free','The station moved to Tokyo'],a:1,e:'Tama became the symbol, while visitors, railway staff, and the local community supported the line.'}
    ]},
    {slug:'women-warriors',ko:{"title":"여성 무사: 나기나타에 매단 시","notes":"어휘: 薙刀(나기나타), 決意(결의)","speech":"나기나타, 결의","questions":[{"q":"만화는 도모에 고젠을 어떻게 소개하나요?","c":["공식 기록이 생애의 모든 일을 증명해요","문학에서는 용감한 여성 무사로 전해지지만 실존 여부는 확실하지 않아요","1868년 아이즈 전투에 참가했어요","나카노 다케코의 다른 이름이에요"],"e":"문학 작품은 도모에 고젠을 용감한 여성 무사로 그리지만, 실제 인물이었는지는 확실하지 않다고 해요."},{"q":"나카노 다케코의 나기나타에 매단 흰 종이에는 무엇이 적혀 있었나요?","c":["전투 지도가 있었어요","가족에게 쓴 편지가 있었어요","결의를 담은 시가 있었어요","무기 사용법이 있었어요"],"e":"흰 종이는 장식이 아니라 다케코의 결의를 담은 시였어요."}]},zh:{"title": "女武者：系在薙刀上的诗", "notes": "词汇：薙刀（日本传统长柄刀）、決意（决心）", "speech": "日本传统长柄刀；决心。", "questions": [{"q": "漫画是怎么介绍巴御前的？", "c": ["官方记录证实了她生平的每一处细节", "文学作品把她描写成勇敢的女武者，但她是否真实存在尚不确定", "她参加了1868年的会津之战", "她就是中野竹子"], "e": "巴御前以勇敢的女武者形象留在文学作品中，但漫画指出，无法确定历史上是否真有其人。"}, {"q": "中野竹子系在薙刀上的白纸写了什么？", "c": ["战场地图", "给家人的一封信", "表达自己决心的一首诗", "武器使用说明"], "e": "她把写有一首诗的白纸系在薙刀上，用它表达自己的决心。"}]},title:'Women Warriors: Words on the Naginata',rail:'Separate literary legend from historical record, then follow the white paper to its meaning.',hint:'Read from the upper right toward the lower left, following panels 1–6.',alt:'An N2 Japanese learning manga about Tomoe Gozen, Nakano Takeko and Japan’s women warriors',questions:[
      {q:'What does the manga say about Tomoe Gozen?',c:['Official records prove every detail of her life','Literature remembers her as a brave woman warrior, but her existence remains uncertain','She fought at Aizu in 1868','She was another name for Nakano Takeko'],a:1,e:'Tomoe Gozen is remembered in literature as a courageous woman warrior, but the manga carefully notes that it is unclear whether she really existed.'},
      {q:"What was written on the white paper tied to Nakano Takeko's naginata?",c:['A battlefield map','A letter to her family','A poem expressing her resolve','Instructions for using the weapon'],a:2,e:"The paper was not decoration. It carried a poem expressing Takeko's resolve and was tied to her naginata."}
    ]},
    {slug:'ramen-system',ko:{"title":"라멘 가게: 5분과 식권 발매기","notes":"어휘: 券売機(식권 발매기), 売り切れ(품절)","speech":"식권 발매기, 품절","questions":[{"q":"유우지는 식권 발매기 앞에서 왜 당황하지 않으려고 했나요?","c":["요리사가 화낼 수 있어서","서두르면 버튼을 잘못 누를 수 있어서","돈이 없어서","뒤에 기다리는 사람이 없어서"],"e":"유우지는 급하게 고르다 보면 버튼을 잘못 누를 수 있다고 생각했어요."},{"q":"특제 라멘이 품절되자 유우지는 무엇을 골랐나요?","c":["가게를 나갔어요","가장 비싼 라멘을 골랐어요","처음 온 손님에게 추천하는 라멘을 골랐어요","아무것도 고르지 않았어요"],"e":"유우지는 처음 온 손님에게 추천하는 메뉴가 적힌 안내를 떠올리고 그 라멘을 골랐어요."}]},zh:{"title": "拉面店里的点餐机", "notes": "词汇：券売機（售券机）、売り切れ（售罄）", "speech": "售券机；售罄。", "questions": [{"q": "YUJI 为什么提醒自己在点餐机前别慌？", "c": ["厨师可能会生气", "一着急可能会按错按钮", "他没带钱", "后面没有人排队"], "e": "YUJI 知道，匆忙点餐时一慌就容易按错按钮。"}, {"q": "特制拉面卖完后，YUJI 选了什么？", "c": ["离开了店", "最贵的一碗拉面", "推荐给第一次来店里的顾客的拉面", "什么都没买"], "e": "他想起给初次到店的顾客看的提示，点了推荐的那碗拉面。"}]},title:'Ramen Shop: Five Minutes, One Machine',rail:'Follow YUJI from panic at the ticket machine to the clue waiting at the entrance.',hint:'Read from the upper right toward the lower left, following the numbered guide.',alt:'An N2 Japanese learning manga about YUJI using a ticket machine in a Japanese ramen shop',questions:[
      {q:'Why did YUJI try not to panic at the ticket machine?',c:['The cook might get angry','He might press the wrong button','He had no money','Nobody was waiting behind him'],a:1,e:'YUJI knew that panicking could make him press the wrong button while choosing quickly.'},
      {q:'What did YUJI choose after the special ramen sold out?',c:['He left the shop','The most expensive bowl','The ramen recommended for first-time customers','Nothing at all'],a:2,e:'He remembered the sign for first-time customers and chose the recommended bowl.'}
    ]},
    {slug:'sushi-history',ko:{"title":"초밥은 처음부터 이런 모습이 아니었어요","notes":"어휘: 発酵(발효), 酢飯(식초로 양념한 밥)","speech":"발효, 식초로 양념한 밥","questions":[{"q":"나무통 속 옛날 초밥을 보고 유우지는 왜 놀랐나요?","c":["생선을 몇 달 동안 발효시키고 밥을 버리기도 해서","생선을 구운 뒤 밥 위에 올려서","초밥에 생선이 들어가지 않아서","주문마다 만드는 데 1년이 걸려서"],"e":"옛날에는 생선을 밥과 함께 몇 달씩 발효시켜 보존했고, 종류에 따라 밥은 버리기도 했어요."},{"q":"니기리 초밥이 에도에서 간편한 한 끼가 될 수 있었던 이유는 무엇인가요?","c":["생선을 1년 동안 발효시켜서","식초로 양념한 밥에 생선을 얹어 노점에서 바로 내놓을 수 있어서","초밥에 밥을 빼서","냉동 생선만 써서"],"e":"밥에 식초를 섞어 신맛을 내므로 오래 발효할 필요 없이 바로 만들어 내놓을 수 있었어요."}]},zh:{"title": "寿司原来不是这个样子", "notes": "词汇：発酵（发酵）、酢飯（醋饭）", "speech": "发酵；醋饭。", "questions": [{"q": "看到木桶里的古早寿司，YUJI 为什么吃惊？", "c": ["鱼要发酵几个月，米饭有时还会被丢掉", "鱼烤熟后才放在米饭上", "寿司里没有鱼", "每份寿司从点单到做好都要一年"], "e": "早期的寿司是保存鱼的一种方法：把鱼和米饭一起发酵几个月，有些做法会在食用前把米饭丢掉。"}, {"q": "握寿司为什么能成为江户的快餐？", "c": ["鱼要发酵整整一年", "把鱼放在醋饭上，就能在摊位上马上端给客人", "寿司里不再放米饭", "只用冷冻鱼"], "e": "用醋饭就有了酸味，省去了长时间发酵的过程，所以握寿司可以现做现卖。"}]},title:"Sushi Wasn't Always Like This",rail:'Follow the barrel, the discarded rice, and the change that turned a preserved food into Edo fast food.',hint:'Start at panel 1 in the upper right and follow the numbers through panel 6.',alt:'An N2 Japanese learning manga about YUJI discovering the surprising history of sushi',fallback:{ja:'https://shimizu510.github.io/japan-unfolded/assets/sushi-history-n2-manga.png',en:'https://shimizu510.github.io/japan-unfolded/assets/sushi-history-manga-english.png'},questions:[
      {q:'Why was YUJI surprised by the old sushi in the wooden barrel?',c:['The fish fermented for months and the rice could be discarded','The fish was grilled before being put on rice','Sushi did not contain fish','Every order took a year to prepare'],a:0,e:'Early sushi preserved fish by fermenting it with rice for months; in some forms, the rice was discarded.'},
      {q:'Why could nigiri become a quick meal in Edo?',c:['The fish fermented for a full year','Fish was placed on vinegared rice and served immediately at stalls','Rice was removed from sushi','Only frozen fish was used'],a:1,e:'Vinegared rice supplied the sourness without a long fermentation, so nigiri could be assembled and served quickly.'}
    ]}
  ];
  var questions=stories.reduce(function(all,item){return all.concat(item.questions);},[]),stateKey='japaneseLearning.manga.n2_manga.nextQuestion.v1';
  var saved=0;
  try{saved=Math.max(0,Math.min(questions.length,Math.floor(Number(localStorage.getItem(stateKey)))||0));}catch(_){}
  var query=new URLSearchParams(location.search),requested=stories.findIndex(function(item){return item.slug===query.get('story')||(query.get('story')==='ramen'&&item.slug==='ramen-system');}),directMode=requested>=0,index=directMode?requested*2:Math.min(questions.length-1,saved),locked=false;
  var reader=root.querySelector('[data-reader]'),quiz=root.querySelector('[data-quiz]'),complete=root.querySelector('[data-complete]'),image=root.querySelector('[data-manga-image]'),frame=root.querySelector('.manga-frame'),status=root.querySelector('[data-image-status]'),progress=root.querySelector('[data-progress-bar]');
  function storyIndex(){return Math.min(stories.length-1,Math.floor(index/2));} function localQuestionIndex(){return index%2;} function story(){return stories[storyIndex()];}
  function setText(selector,value){var node=root.querySelector(selector);if(node)node.textContent=value;}
  var language=query.get('studyLanguage');
  if(!['en','ko-KR','zh-CN'].includes(language)){
    try{language=localStorage.getItem('dramap.studyLanguage');}catch(_){}
  }
  var korean=language==='ko-KR',chinese=language==='zh-CN';
  function localized(en,zh,ko){return korean?ko||en:chinese?zh:en;}
  function translation(){return korean?story().ko:chinese?story().zh:null;}
  function displayQuestion(){var story=translation();return story?story.questions[index%2]:questions[index];}
  var speakButton=document.createElement('button');
  speakButton.type='button';
  speakButton.className='manga-secondary';
  speakButton.textContent=korean?'문제와 어휘 듣기':'朗读';
  speakButton.lang=korean?'ko-KR':'zh-CN';
  speakButton.hidden=true;
  root.querySelector('[data-question]').after(speakButton);
  speakButton.onclick=function(){
    var story=translation();
    if(!story||!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;
    var synth=window.speechSynthesis,voices=synth.getVoices();
    var voice=korean?voices.find(function(v){return /^ko(?:[-_]|$)/i.test(v.lang);}):voices.find(function(v){return /^zh[-_]CN$/i.test(v.lang);})||
      voices.find(function(v){return /^zh[-_]Hans(?:[-_]CN)?$/i.test(v.lang);});
    if(!voice)return;
    var utterance=new SpeechSynthesisUtterance(displayQuestion().q+' '+story.speech);
    utterance.voice=voice;
    utterance.lang=korean?'ko-KR':voice.lang;
    synth.cancel();
    synth.speak(utterance);
  };
  function save(value){try{localStorage.setItem(stateKey,String(value));}catch(_){}window.dispatchEvent(new CustomEvent('manga-progress',{detail:{courseId:'n2_manga',completedSteps:value,totalSteps:questions.length,progressPercent:value*100/questions.length}}));}
  function loadImage(lang){var item=story(),slug=item.slug.replace(/-/g,'%2D'),ext=item.ext||'jpg',base=firebase+slug+'%2Fv1%2F',fallback=item.fallback?item.fallback[lang]:(item.slug==='women-warriors'||item.slug==='ramen-system'?'../../../assets/manga/n2-'+item.slug+'/'+lang+'.jpg':null);frame.classList.remove('loaded');status.textContent=localized('Loading manga…','正在加载漫画…','만화를 불러오는 중…');image.dataset.fallback='0';image.alt=localized(item.alt,lang==='ja'?'日文漫画页':'英文漫画页',lang==='ja'?'일본어판 만화':'영어판 만화');image.onload=function(){frame.classList.add('loaded');};image.onerror=function(){if(fallback&&image.dataset.fallback==='0'){image.dataset.fallback='1';image.src=fallback;return;}if(window.showKoreanLessonLoadError?.(status,'manga',function(){loadImage(lang);}))return;status.textContent=localized('The manga could not be loaded. Please try again.','漫画加载失败。请重试。','만화를 불러오지 못했어요. 다시 시도해 주세요.');};image.src=base+lang+'.'+ext+'?alt=media';root.querySelectorAll('[data-manga-language]').forEach(function(button){var active=button.dataset.mangaLanguage===lang;button.classList.toggle('active',active);button.setAttribute('aria-pressed',active?'true':'false');});}
  function updateStory(){
    var item=story(),zh=translation();
    setText('[data-ui="lessonTitle"]',zh?zh.title:item.title);
    setText('[data-ui="quizRail"]',localized(item.rail,'请在漫画中找出答题依据。','만화에서 답의 근거를 찾아보세요.'));
    setText('[data-ui="readerHint"]',zh?(korean?'오른쪽 위부터 번호 순서대로 읽으세요. ':'从右上角开始，按编号阅读。')+zh.notes:item.hint);
    setText('.lesson-number',localized('N2 MANGA','N2 漫画','N2 만화')+' · 0'+(storyIndex()+1));
    if(!zh)return;
    setText('[data-ui="readerKicker"]',korean?'만화 읽기':'阅读漫画');
    setText('[data-ui="readerTitle"]',korean?'일본어판부터 읽어 보세요.':'先读日文版。');
    setText('[data-start-questions]',korean?'문제 풀기 →':'开始答题 →');
    setText('[data-reread]',korean?'▣ 만화 다시 읽기':'▣ 重读漫画');
    setText('[data-complete] .complete-mark',korean?'완료':'完成');
    setText('[data-complete] .manga-kicker',korean?'N2 만화 학습 완료':'N2 漫画全部学完');
    setText('[data-complete] h2',korean?'이야기 다섯 편을 모두 읽었어요!':'你读懂了漫画内容！');
    setText('[data-complete] h2 + p',korean?'N2 만화 다섯 편을 읽고 문제를 모두 풀었어요.':'你已完成全部 N2 漫画和练习题。');
    setText('[data-read-again]',korean?'다시 읽기':'再读一遍');
    setText('[data-complete] .manga-primary',korean?'강좌 목록으로 →':'返回课程列表 →');
  }
  function showReader(){updateStory();reader.hidden=false;quiz.hidden=true;complete.hidden=true;progress.style.width=Math.round(index*100/questions.length)+'%';loadImage('ja');reader.scrollIntoView({behavior:'smooth',block:'start'});}
  function showQuiz(){updateStory();reader.hidden=true;quiz.hidden=false;complete.hidden=true;progress.style.width=Math.round(index*100/questions.length)+'%';renderQuestion();quiz.scrollIntoView({behavior:'smooth',block:'start'});}
  function renderQuestion(){locked=false;speakButton.hidden=!translation();var item=displayQuestion();setText('[data-question-count]',localized('Question '+(localQuestionIndex()+1)+' of 2','第 '+(localQuestionIndex()+1)+' 题，共 2 题','문제 '+(localQuestionIndex()+1)+' / 2'));setText('[data-question-number]',String(localQuestionIndex()+1).padStart(2,'0'));setText('[data-question]',item.q);var feedback=root.querySelector('[data-feedback]');feedback.textContent='';feedback.className='quiz-feedback';var choices=root.querySelector('[data-choices]');choices.innerHTML='';item.c.forEach(function(label,choiceIndex){var button=document.createElement('button');button.type='button';button.className='quiz-choice';button.textContent=label;button.addEventListener('click',function(){choose(choiceIndex);});choices.appendChild(button);});}
  function choose(selected){if(locked)return;locked=true;var item=questions[index],correct=selected===item.a,buttons=root.querySelectorAll('.quiz-choice');buttons.forEach(function(button,buttonIndex){button.disabled=true;if(buttonIndex===item.a)button.classList.add('correct');});var feedback=root.querySelector('[data-feedback]');feedback.textContent=(correct?localized('Correct! ','答对了！','정답이에요! '):localized('Not quite. ','再试一次。','다시 풀어 보세요. '))+displayQuestion().e;feedback.classList.add(correct?'good':'try');window.setTimeout(function(){if(!correct){renderQuestion();return;}var next=index+1;if(directMode){if(next<(requested+1)*2){index=next;renderQuestion();return;}if(saved>=requested*2){saved=Math.max(saved,next);save(saved);}directMode=false;if(saved>=questions.length){quiz.hidden=true;complete.hidden=false;progress.style.width='100%';complete.scrollIntoView({behavior:'smooth',block:'start'});return;}index=Math.min(saved,questions.length-1);showReader();return;}if(next<questions.length){index=next;saved=Math.max(saved,index);save(saved);if(index%2===0)showReader();else renderQuestion();return;}saved=questions.length;save(saved);quiz.hidden=true;complete.hidden=false;progress.style.width='100%';try{localStorage.setItem('japaneseLearning.n2Manga.collection.completed.v1','true');}catch(_){}complete.scrollIntoView({behavior:'smooth',block:'start'});},1150);}
  root.querySelectorAll('[data-manga-language]').forEach(function(button){button.addEventListener('click',function(){loadImage(button.dataset.mangaLanguage);});});
  root.querySelector('[data-start-questions]').addEventListener('click',showQuiz);root.querySelector('[data-reread]').addEventListener('click',showReader);root.querySelector('[data-read-again]').addEventListener('click',function(){index=0;save(0);showReader();});
  if(query.get('resume')==='1'&&saved>0&&saved%2!==0)showQuiz();else showReader();
})();
