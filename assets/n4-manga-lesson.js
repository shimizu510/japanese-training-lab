(function(){
  var root=document.querySelector('[data-manga-app]');if(!root)return;
  var storage='https://firebasestorage.googleapis.com/v0/b/poketquest-3a73d.firebasestorage.app/o/japaneseLearning%2Fmanga%2Fn4%2F';
  var stories=[
    {slug:'toilets',fallback:'n4-toilets',title:'Japan’s Toilets: The System Under the Buttons',rail:'Look for what failed—and what the manga says matters more than buttons.'},
    {slug:'akihabara',fallback:'n4-akihabara',title:'Akihabara: What Never Changes',rail:'Look for why the shops gathered and what remained after the products changed.'},
    {slug:'aka-manto',fallback:'n4-aka-manto',title:'Aka Manto: Refuse the Trap',rail:'Look for what happened after YUJI chose red and which earlier warning helped him escape.'},
    {slug:'capsule-toys',fallback:'n4-capsule-toys',title:'Japan’s Craziest Capsule Toys',rail:'Watch what YUJI does with his duplicate.'},
    {slug:'mermaid-mummy',fallback:'n4-mermaid-mummy',title:'The Doll in the Box',rail:'Notice what YUJI asks for and what makes him back away.'}
  ];
  var copy={readerKicker:'READ THE STORY',readerTitle:'Start with the Japanese edition.',readerHint:'Read from the upper right and follow the numbered panels.',completeTitle:'You understood all five stories.',completeCopy:'You completed the N4 manga collection, including The Doll in the Box.',startQuestions:'Start this manga’s questions →',reread:'▣ Read the manga again',readAgain:'Read the collection again',backToCourses:'Back to courses →'};
  var questions=[
    {q:'What did YUJI realize when the power and water stopped?',c:['Machines alone cannot help everyone','Foreign toilets cannot be used','They had to leave the station','Pressing every button would help'],a:0,e:'Useful machines cannot help people when the systems beneath them stop.'},
    {q:"What is the true power of Japan's toilets in the manga?",c:['Many buttons','A warm seat','A system that does not leave people stranded','A privacy sound'],a:2,e:'Their strength is accessible, understandable, maintained infrastructure.'},
    {q:'Why did radio shops gather in Akihabara after the war?',c:['Street shops moved close to the station','Anime had become popular','A large shrine was built','The trains stopped running'],a:0,e:'Street vendors were moved to covered spaces near and beneath the railway, creating a concentrated radio-parts market.'},
    {q:'What stayed the same in Akihabara even when the products changed?',c:['Its wide roads','Its old radios','People gathering to treasure and deeply understand what they love','The names of every shop'],a:2,e:'The products changed, but the culture of deep specialist interest remained.'},
    {q:"What happened after YUJI chose red when Aka Manto asked 'red or blue'?",c:['Red cloth pinned him in place','Blue water flooded the room','The exit opened immediately','Aka Manto became his friend'],a:0,e:'Red cloth wrapped around YUJI and stopped him from moving.'},
    {q:"How did YUJI escape Aka Manto's forced choice?",c:['He changed his answer to blue','He refused to choose either red or blue','He shouted for help','He gave Aka Manto his phone'],a:1,e:"Remembering the viewer's warning, YUJI rejected the two choices instead of choosing another color."},
    {q:"What did YUJI get from the capsule machine twice?",c:["A camera","The same traffic cone","A microphone","A train model"],a:1,e:"Both turns produced the same miniature traffic cone."},
    {q:"How did YUJI get the camera before his livestream?",c:["He used the machine again","A staff member gave it to him","He traded his duplicate cone","He bought it from a friend"],a:2,e:"He traded a duplicate cone for a camera."},
    {q:"Why does YUJI show the caretaker an image on his phone?",c:["To ask to see the object in the picture","To ask him to take a photo","To report a broken phone","To show him the way to the temple"],a:0,e:"YUJI points to the picture, and the caretaker opens a box containing the figure."},
    {q:"Why does YUJI back away toward the door?",c:["The caretaker asks him to leave","The box falls off the table","The shadow reaches toward him","He hears someone outside"],a:2,e:"The figure stays in the box while its shadow reaches toward YUJI."}
  ];
  var incoming = new URLSearchParams(location.search).get('studyLanguage');
  var korean = (incoming || localStorage.getItem('dramap.studyLanguage')) === 'ko-KR';
  var koreanStories = {"toilets": {"title": "일본의 화장실: 버튼 뒤에 숨은 시스템", "notes": "어휘: 便座(변기 시트), 断水(단수)", "speech": "변기 시트, 단수", "questions": [{"q": "전기와 물이 끊겼을 때 유우지는 무엇을 깨달았나요?", "c": ["기계만으로는 모두를 도울 수 없어요", "외국 화장실은 사용할 수 없어요", "역을 떠나야 해요", "버튼을 모두 누르면 해결돼요"], "e": "전기나 물을 공급하는 시스템이 멈추면 편리한 기기도 사람들에게 도움이 되지 못해요."}, {"q": "만화에서 말하는 일본 화장실의 진짜 강점은 무엇인가요?", "c": ["버튼이 많아요", "변기 시트가 따뜻해요", "누구나 이용할 수 있도록 시설을 관리하는 체계가 있어요", "소리를 가려 주는 기능이 있어요"], "e": "꾸준히 관리하고 사용법을 쉽게 안내해 누구나 안심하고 이용할 수 있다는 점이에요."}]}, "akihabara": {"title": "아키하바라: 변하지 않는 것", "notes": "어휘: 部品(부품), 駅(역)", "speech": "부품, 역", "questions": [{"q": "전쟁이 끝난 뒤 라디오 가게가 아키하바라에 모인 이유는 무엇인가요?", "c": ["노점이 역 근처로 옮겨 갔어요", "애니메이션이 인기를 끌었어요", "큰 신사가 들어섰어요", "전철 운행이 멈췄어요"], "e": "노점이 철길 주변으로 옮겨 오면서 라디오 부품을 파는 가게들이 모여 시장을 이뤘어요."}, {"q": "파는 물건이 바뀌어도 아키하바라에서 그대로인 것은 무엇인가요?", "c": ["넓은 도로", "오래된 라디오", "같은 취미를 가진 사람들이 모여 깊이 파고드는 문화", "모든 가게의 이름"], "e": "상품은 바뀌었지만, 좋아하는 것을 함께 깊이 알아가는 문화는 남아 있어요."}]}, "aka-manto": {"title": "빨간 망토: 함정에서 벗어나기", "notes": "어휘: 赤(빨간색), 青(파란색), 選ぶ(고르다)", "speech": "빨간색, 파란색, 고르다", "questions": [{"q": "빨간 망토가 빨간색과 파란색 중 하나를 고르라고 했어요. 유우지가 빨간색을 고르자 무슨 일이 일어났나요?", "c": ["빨간 천에 감겨 움직일 수 없었어요", "파란 물이 방 안에 가득 찼어요", "출구가 바로 열렸어요", "빨간 망토가 친구가 됐어요"], "e": "빨간 천이 유우지를 휘감아서 움직일 수 없게 됐어요."}, {"q": "유우지는 빨간 망토가 내민 두 가지 선택에서 어떻게 벗어났나요?", "c": ["파란색으로 답을 바꿨어요", "빨간색도 파란색도 고르지 않았어요", "큰 소리로 도움을 청했어요", "빨간 망토에게 휴대전화를 줬어요"], "e": "유우지는 시청자의 경고를 떠올리고 두 색 가운데 어느 것도 고르지 않았어요."}]}, "capsule-toys": {"title": "일본의 기상천외한 캡슐 장난감", "notes": "어휘: ガチャ(캡슐 뽑기), 交換(교환)", "speech": "캡슐 뽑기, 교환", "questions": [{"q": "유우지는 캡슐 뽑기에서 무엇을 두 번 뽑았나요?", "c": ["카메라", "같은 안전 고깔", "마이크", "기차 모형"], "e": "두 번 모두 똑같은 미니어처 안전 고깔이 나왔어요."}, {"q": "유우지는 생방송 전에 어떻게 카메라를 구했나요?", "c": ["한 번 더 뽑았어요", "직원에게 받았어요", "중복으로 뽑은 고깔을 카메라와 바꿨어요", "친구에게 샀어요"], "e": "중복으로 뽑은 고깔 하나를 카메라와 바꿨어요."}]}, "mermaid-mummy": {"title": "상자 속 인형", "notes": "어휘: 人魚(인어), 箱(상자), 影(그림자)", "speech": "인어, 상자, 그림자", "questions": [{"q": "유우지는 왜 절을 관리하는 분에게 휴대전화 속 그림을 보여 줬나요?", "c": ["그림 속 물건을 보고 싶어서", "사진을 찍어 달라고 부탁하려고", "휴대전화가 고장 났다고 말하려고", "절로 가는 길을 알려 주려고"], "e": "유우지가 그림을 가리키자 관리인이 인어 미라가 든 상자를 열었어요."}, {"q": "유우지는 왜 문 쪽으로 뒷걸음질 쳤나요?", "c": ["관리인이 돌아가라고 해서", "상자가 탁자에서 떨어져서", "그림자가 유우지 쪽으로 다가와서", "밖에서 사람 목소리가 들려서"], "e": "인어 미라는 상자 안에 그대로 있었지만 그림자가 유우지 쪽으로 다가왔어요."}]}};
  function localizedQuestion(){var t=korean&&koreanStories[stories[storyIndex()].slug];return t?t.questions[index%2]:questions[index];}
  Object.keys(copy).forEach(function(key){var node=root.querySelector('[data-ui="'+key+'"]');if(node)node.textContent=copy[key];});
  var reader=root.querySelector('[data-reader]'),quiz=root.querySelector('[data-quiz]'),complete=root.querySelector('[data-complete]'),image=root.querySelector('[data-manga-image]'),frame=root.querySelector('.manga-frame'),status=root.querySelector('[data-image-status]'),progress=root.querySelector('[data-progress-bar]'),stateKey='japaneseLearning.manga.n4_manga.nextQuestion.v1';
  var saved=Math.max(0,Math.min(questions.length,Number(localStorage.getItem(stateKey))||0));
  var params=new URLSearchParams(location.search),directStory=params.get('story');
  var directIndex=stories.findIndex(function(story){return story.slug===directStory;});
  var index=directIndex>=0?directIndex*2:Math.min(questions.length-1,saved),locked=false;
  var extraKey=stateKey+'.extra';
  var extra=new Set(JSON.parse(localStorage.getItem(extraKey)||'[]'));
  function firstPending(){return saved;}
  function storyIndex(){return Math.min(stories.length-1,Math.floor(index/2));}
  function save(value){
    if(value===0){saved=0;extra.clear();}
    else if(value-1>=saved){extra.add(value-1);while(extra.delete(saved))saved++;}
    localStorage.setItem(stateKey,String(saved));
    localStorage.setItem(extraKey,JSON.stringify(Array.from(extra)));
    var done=saved+extra.size;
    window.dispatchEvent(new CustomEvent('manga-progress',{detail:{courseId:'n4_manga',completedSteps:done,totalSteps:questions.length,progressPercent:done*100/questions.length}}));
  }
  function updateStoryCopy(){var story=stories[storyIndex()],title=root.querySelector('[data-ui="lessonTitle"]'),rail=root.querySelector('[data-ui="quizRail"]');var t=korean&&koreanStories[story.slug];if(title)title.textContent=t?t.title:story.title;if(rail)rail.textContent=t?'만화에서 답의 근거를 찾아보세요.':story.rail;var hint=root.querySelector('[data-ui="readerHint"]');if(hint&&t)hint.textContent='오른쪽 위에서 왼쪽 아래로 읽으세요. '+t.notes;}
  function loadImage(lang){var story=stories[storyIndex()],firebase=storage+story.slug+'%2Fv1%2F';frame.classList.remove('loaded');status.textContent='Loading manga…';image.dataset.fallback='0';image.onload=function(){frame.classList.add('loaded');status.textContent='';};image.onerror=function(){if(image.dataset.fallback==='0'){image.dataset.fallback='1';image.src=story.slug==='mermaid-mummy'?'https://shimizu510.github.io/japan-unfolded/assets/mermaid-mummy-manga-'+lang+'.jpg':'/japanese-training-lab/assets/manga/'+story.fallback+'/'+lang+'.jpg';return;}status.textContent='The manga could not be loaded. Please try again.';};image.src=firebase+lang+'.jpg?alt=media';root.querySelectorAll('[data-manga-language]').forEach(function(button){var active=button.dataset.mangaLanguage===lang;button.classList.toggle('active',active);button.setAttribute('aria-pressed',active?'true':'false');});updateStoryCopy();}
  function showReader(){reader.hidden=false;quiz.hidden=true;complete.hidden=true;progress.style.width=Math.round(index*100/questions.length)+'%';loadImage('ja');reader.scrollIntoView({behavior:'smooth',block:'start'});}
  function showQuiz(){reader.hidden=true;quiz.hidden=false;complete.hidden=true;renderQuestion();quiz.scrollIntoView({behavior:'smooth',block:'start'});}
  function renderQuestion(){locked=false;var item=localizedQuestion();progress.style.width=Math.round(index*100/questions.length)+'%';root.querySelector('[data-question-count]').textContent=korean?'문제 '+(index+1)+' / '+questions.length:'Question '+(index+1)+' of '+questions.length;root.querySelector('[data-question-number]').textContent=String(index+1).padStart(2,'0');root.querySelector('[data-question]').textContent=item.q;updateStoryCopy();var feedback=root.querySelector('[data-feedback]');feedback.textContent='';feedback.className='quiz-feedback';var choices=root.querySelector('[data-choices]');choices.innerHTML='';item.c.forEach(function(label,choiceIndex){var button=document.createElement('button');button.type='button';button.className='quiz-choice';button.textContent=label;button.addEventListener('click',function(){choose(choiceIndex);});choices.appendChild(button);});}
  function choose(selected){if(locked)return;locked=true;var item=questions[index],buttons=root.querySelectorAll('.quiz-choice'),correct=selected===item.a;buttons.forEach(function(button,buttonIndex){button.disabled=true;if(buttonIndex===item.a)button.classList.add('correct');});var feedback=root.querySelector('[data-feedback]');feedback.textContent=(korean?(correct?'정답이에요! ':'다시 풀어 보세요. '):(correct?'Correct! ':'Not quite. '))+localizedQuestion().e;feedback.classList.add(correct?'good':'try');window.setTimeout(function(){if(!correct){renderQuestion();return;}save(index+1);if(index%2===0){index++;renderQuestion();return;}if(firstPending()<questions.length){index=firstPending();if(index%2===0)showReader();else renderQuestion();return;}quiz.hidden=true;complete.hidden=false;progress.style.width='100%';localStorage.setItem('japaneseLearning.n4Manga.collection.completed.v2','true');complete.scrollIntoView({behavior:'smooth',block:'start'});},1150);}
  root.querySelectorAll('[data-manga-language]').forEach(function(button){button.addEventListener('click',function(){loadImage(button.dataset.mangaLanguage);});});root.querySelector('[data-start-questions]').addEventListener('click',showQuiz);root.querySelector('[data-reread]').addEventListener('click',showReader);root.querySelector('[data-read-again]').addEventListener('click',function(){index=0;save(0);showReader();});
  if(korean){
    var narration=document.createElement('button');
    narration.type='button';
    narration.className='manga-secondary';
    narration.textContent='문제와 어휘 듣기';
    root.querySelector('[data-question]').after(narration);
    narration.addEventListener('click',function(){
      var synthesis=window.speechSynthesis;
      if(!synthesis||typeof SpeechSynthesisUtterance==='undefined')return;
      var voice=synthesis.getVoices().find(function(candidate){return /^ko(?:[-_]|$)/i.test(candidate.lang);});
      if(!voice)return;
      var story=koreanStories[stories[storyIndex()].slug];
      var utterance=new SpeechSynthesisUtterance(localizedQuestion().q+' '+story.speech);
      utterance.lang='ko-KR';
      utterance.voice=voice;
      synthesis.cancel();
      synthesis.speak(utterance);
    });
  }
  loadImage('ja');if(directIndex>=0)showReader();else if(params.get('resume')==='1'&&saved>0&&saved<questions.length){if(saved%2===0)showReader();else showQuiz();}else if(params.get('view')==='manga')showReader();
})();
