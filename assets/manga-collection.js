(function(){
  var config=window.JAPANESE_MANGA_COLLECTION,root=document.querySelector('[data-manga-app]');if(!config||!root)return;
  var questions=config.stories.reduce(function(all,story){return all.concat(story.questions);},[]),key='japaneseLearning.manga.'+config.courseId+'.nextQuestion.v1';
  var saved=0;
  try { saved=Math.max(0,Math.min(questions.length,Math.floor(Number(localStorage.getItem(key)))||0)); } catch (_) {}
  var query=new URLSearchParams(location.search),index=Math.min(questions.length-1,saved),locked=false;
  var requested=config.stories.findIndex(function(story){return story.slug===query.get('story');}),readerOverride=requested>=0?requested:null;
  var reader=root.querySelector('[data-reader]'),quiz=root.querySelector('[data-quiz]'),complete=root.querySelector('[data-complete]'),image=root.querySelector('[data-manga-image]'),frame=root.querySelector('.manga-frame'),status=root.querySelector('[data-image-status]'),progress=root.querySelector('[data-progress-bar]');
  function storyIndex(){return Math.min(config.stories.length-1,readerOverride===null?Math.floor(index/2):readerOverride);} function localIndex(){return index%2;} function story(){return config.stories[storyIndex()];}
  function text(selector,value){var node=root.querySelector(selector);if(node)node.textContent=value;}
  var language=query.get('studyLanguage');
  if(!['en','ko-KR','zh-CN','id-ID'].includes(language)){
    try{language=localStorage.getItem('dramap.studyLanguage');}catch(_){}
  }
  var chinese=language==='zh-CN';
  if(chinese)root.querySelectorAll('[data-manga-language]').forEach(function(button){
    button.textContent=button.dataset.mangaLanguage==='ja'?'日文版':'英文版';
  });
  var korean=language==='ko-KR' && config.stories.some(function(item){return item.ko;});
  var indonesian=language==='id-ID';
  if(indonesian)root.querySelectorAll('[data-manga-language]').forEach(function(button){
    button.textContent=button.dataset.mangaLanguage==='ja'?'Bahasa Jepang':'Bahasa Inggris';
  });
  var indonesianLabels={
    'Loading manga…':'Memuat manga…','The manga image could not be loaded.':'Gambar manga gagal dimuat.',
    'The manga could not be loaded. Please try again.':'Manga gagal dimuat. Silakan coba lagi.',
    'Start the questions →':'Mulai menjawab soal →','▣ Read the manga again':'▣ Baca ulang manga',
    'Correct! ':'Benar! ','Not quite. ':'Belum tepat. ','Look for evidence in the story.':'Cari petunjuk dalam cerita.'
  };
  var koreanCourseTitle=(config.level==='FOUNDATION'?'기초':config.level)+' 만화';
  function storyTranslation(){return indonesian?story().id:korean?story().ko:chinese?story().zh:null;}
  function localized(english,chineseText,koreanText){
    if(indonesian)return indonesianLabels[english]||english;
    return korean?koreanText||english:chinese?chineseText||english:english;
  }
  function speakGuidance(text) {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
    var voices=speechSynthesis.getVoices();
    var voice=indonesian?voices.find(function(v){return /^id(?:[-_]|$)/i.test(v.lang);}):korean?voices.find(function(v){return /^ko(?:[-_]|$)/i.test(v.lang);}):
      voices.find(function(v){return /^zh[-_]CN$/i.test(v.lang);}) ||
      voices.find(function(v){return /^zh[-_]Hans(?:[-_]CN)?$/i.test(v.lang);});
    if (!voice) return;
    var utterance=new SpeechSynthesisUtterance(text);
    utterance.lang=indonesian?'id-ID':korean?'ko-KR':voice.lang;
    utterance.voice=voice;
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
  }
  var speakButton;
  if (config.stories.some(function(item){return item.zh||item.ko||item.id;})) {
    speakButton = document.createElement('button');
    speakButton.type = 'button';
    speakButton.className = 'manga-secondary';
    speakButton.textContent = indonesian?'Dengarkan soal dan kosakata':korean?'문제와 어휘 듣기':'朗读';
    speakButton.lang = indonesian?'id-ID':korean?'ko-KR':'zh-CN';
    root.querySelector('[data-question]').after(speakButton);
    speakButton.onclick = function() {
      var translation = storyTranslation();
      if (translation) speakGuidance(translation.questions[localIndex()].q + ' ' + translation.speech);
    };
  }
  function save(value){saved=Math.max(saved,value);try{localStorage.setItem(key,String(saved));}catch(_){}window.dispatchEvent(new CustomEvent('manga-progress',{detail:{courseId:config.courseId,completedSteps:saved,totalSteps:questions.length,progressPercent:saved*100/questions.length}}));}
  function load(lang){var item=story();frame.classList.remove('loaded');status.textContent=localized('Loading manga…','正在加载漫画…','만화를 불러오는 중…');image.dataset.fallback='0';image.alt=indonesian?(lang==='ja'?'Halaman manga bahasa Jepang: ':'Halaman manga bahasa Inggris: ')+(storyTranslation()?.title||item.title):localized(item.alt||item.title,lang==='ja'?'日文漫画页':'英文漫画页',lang==='ja'?'일본어판 만화':'영어판 만화');image.onload=function(){frame.classList.add('loaded');};image.onerror=function(){if(item.fallback&&image.dataset.fallback==='0'){image.dataset.fallback='1';image.src=item.fallback[lang];return;}if(window.showKoreanLessonLoadError?.(status,'manga',function(){load(lang);}))return;status.textContent=localized('The manga could not be loaded. Please try again.','漫画加载失败。请重试。','만화를 불러오지 못했어요. 다시 시도해 주세요.');};image.src=item.images[lang];root.querySelectorAll('[data-manga-language]').forEach(function(button){var active=button.dataset.mangaLanguage===lang;button.classList.toggle('active',active);button.setAttribute('aria-pressed',active?'true':'false');});}
  var initialRail = root.querySelector('[data-ui="quizRail"]')?.textContent;
  var initialReaderKicker = root.querySelector('[data-ui="readerKicker"]')?.textContent;
  function update() {
    var item=story(), translation=storyTranslation();
    text('[data-ui="lessonTitle"]',translation ? translation.title : item.title);
    text('[data-ui="quizRail"]',localized(item.rail||initialRail||'Look for evidence in the story.','请在漫画中找出答题依据。','만화에서 답의 근거를 찾아보세요.'));
    text('[data-ui="readerHint"]',translation ? (indonesian?'Baca dari kanan atas ke kiri bawah. ':korean?'오른쪽 위에서 왼쪽 아래로 읽으세요. ':'请从右上角读到左下角。') + translation.notes : item.hint||'Read from the upper right toward the lower left.');
    if(indonesian||korean||chinese)text('[data-ui="readerTitle"]',indonesian?'Baca edisi bahasa Jepang terlebih dahulu.':korean?'일본어판부터 읽어 보세요.':'请先阅读日文版。');
    if(initialReaderKicker) text('[data-ui="readerKicker"]',localized(initialReaderKicker,'阅读漫画','만화 읽기'));
    text('[data-start-questions]',localized('Start the questions →','开始答题 →','문제 풀기 →'));
    text('[data-reread]',localized('▣ Read the manga again','▣ 重读漫画','▣ 만화 다시 읽기'));
    text('.lesson-number',localized(config.level+' MANGA · 0'+(storyIndex()+1),(config.level==='FOUNDATION'?'基础漫画':config.level+' 漫画')+' · 0'+(storyIndex()+1),koreanCourseTitle+' · 0'+(storyIndex()+1)));
  }
  function showReader(){update();reader.hidden=false;quiz.hidden=true;complete.hidden=true;progress.style.width=Math.round(index*100/questions.length)+'%';load('ja');reader.scrollIntoView({behavior:'smooth',block:'start'});}
  function showQuiz(){if(readerOverride!==null){index=storyTranslation() ? (Math.floor(saved/2)===readerOverride && saved<questions.length ? saved : readerOverride*2) : (saved<questions.length?Math.min(questions.length-1,saved):readerOverride*2);readerOverride=null;}update();reader.hidden=true;quiz.hidden=false;complete.hidden=true;render();quiz.scrollIntoView({behavior:'smooth',block:'start'});}
  function render(){locked=false;var translation=storyTranslation(),item=translation ? translation.questions[localIndex()] : questions[index];if(speakButton)speakButton.hidden=!translation;text('[data-question-count]',indonesian?'Soal '+(localIndex()+1)+' dari 2':localized('Question '+(localIndex()+1)+' of 2','第 '+(localIndex()+1)+' 题，共 2 题','문제 '+(localIndex()+1)+' / 2'));text('[data-question-number]',String(localIndex()+1).padStart(2,'0'));text('[data-question]',item.q);var feedback=root.querySelector('[data-feedback]');feedback.textContent='';feedback.className='quiz-feedback';var choices=root.querySelector('[data-choices]');choices.innerHTML='';item.c.forEach(function(label,i){var button=document.createElement('button');button.type='button';button.className='quiz-choice';button.textContent=label;button.onclick=function(){choose(i);};choices.appendChild(button);});}
  function showCompletion() {
    if (indonesian) {
      text('[data-complete] .complete-mark','Selesai');
      text('[data-complete] .manga-kicker','Latihan manga selesai');
      text('[data-complete] h2','Semua cerita sudah dibaca!');
      text('[data-complete] h2 + p','Anda telah membaca '+config.stories.length+' cerita dan menjawab semua soal.');
      text('[data-read-again]','Baca lagi');
      text('[data-complete] .manga-primary','Kembali ke daftar kursus →');
    } else if (korean) {
      text('[data-complete] .complete-mark','완료');
      text('[data-complete] .manga-kicker',koreanCourseTitle+' 학습 완료');
      text('[data-complete] h2','모든 이야기를 읽었어요!');
      text('[data-complete] h2 + p',koreanCourseTitle+' '+config.stories.length+'편을 읽고 문제를 모두 풀었어요.');
      text('[data-read-again]','다시 읽기');
      text('[data-complete] .manga-primary','강좌 목록으로 →');
    } else if (chinese) {
      text('[data-complete] .complete-mark','完成');
      text('[data-complete] .manga-kicker',config.level==='FOUNDATION'?'基础漫画全部学完':config.level+' 漫画全部学完');
      text('[data-complete] h2','你读懂了漫画内容！');
      text('[data-complete] h2 + p',config.level==='FOUNDATION'?'你已读完全部 '+config.stories.length+' 篇基础漫画，并答完了所有题目。':'你已读完全部 '+config.level+' 漫画，并答完了所有题目。');
      text('[data-read-again]','再读一遍');
      text('[data-complete] .manga-primary','返回课程列表 →');
    }
    quiz.hidden=true;
    complete.hidden=false;
    progress.style.width='100%';
    complete.scrollIntoView({behavior:'smooth',block:'start'});
  }
  function choose(selected){if(locked)return;locked=true;var item=questions[index],correct=selected===item.a,buttons=root.querySelectorAll('.quiz-choice');buttons.forEach(function(button,i){button.disabled=true;if(i===item.a)button.classList.add('correct');});var feedback=root.querySelector('[data-feedback]');var translation=storyTranslation();feedback.textContent=(correct?localized('Correct! ','答对了！','정답이에요! '):localized('Not quite. ','再试一次。','다시 풀어 보세요. '))+(translation ? translation.questions[localIndex()].e : item.e);feedback.classList.add(correct?'good':'try');setTimeout(function(){if(!correct){render();return;}if(index+1<questions.length){index++;save(index);if(index%2===0)showReader();else render();return;}save(questions.length);showCompletion();},1150);}
  root.querySelectorAll('[data-manga-language]').forEach(function(button){button.onclick=function(){load(button.dataset.mangaLanguage);};});root.querySelector('[data-start-questions]').onclick=showQuiz;root.querySelector('[data-reread]').onclick=function(){readerOverride=null;showReader();};root.querySelector('[data-read-again]').onclick=function(){index=0;readerOverride=null;showReader();};
  if(query.get('resume')==='1'&&saved>0&&saved%2!==0)showQuiz();else showReader();
})();
