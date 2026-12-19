(function(){
  var root=document.querySelector('[data-manga-app]');if(!root)return;
  var path=location.pathname,course=path.indexOf('/foundation/')>=0?'foundation_manga':path.indexOf('/n5/')>=0?'n5_manga':path.indexOf('/n4/')>=0?'n4_manga':path.indexOf('/n2/')>=0?'n2_manga':path.indexOf('/n1/')>=0?'n1_manga':'n3_manga';
  var incoming = new URLSearchParams(location.search);
  var studyLanguage = incoming.get('studyLanguage');
  var language = studyLanguage;
  if (!['en', 'ko-KR', 'zh-CN', 'id-ID'].includes(language)) {
    try { language = localStorage.getItem('dramap.studyLanguage'); } catch (_) {}
  }
  var korean = language === 'ko-KR', chinese = language === 'zh-CN', indonesian = language === 'id-ID';
  if (korean || chinese || indonesian) {
    root.querySelectorAll('[data-manga-language]').forEach(function(button) {
      var japanese = button.dataset.mangaLanguage === 'ja';
      button.textContent = indonesian ? (japanese ? 'Bahasa Jepang' : 'Bahasa Inggris') : korean ? (japanese ? '일본어판' : '영어판') : (japanese ? '日文版' : '英文版');
    });
  }
  var totals = {foundation_manga:10,n5_manga:6,n4_manga:10,n3_manga:8,n2_manga:10,n1_manga:8};
  var total = totals[course], key = 'japaneseLearning.manga.' + course + '.nextQuestion.v1';
  var done = 0;
  try { done = Math.max(0, Math.min(total, Math.floor(Number(localStorage.getItem(key))) || 0)); } catch (_) {}
  var percent = Math.round(done * 100 / total);
  var copy = indonesian ? {
    progress: 'KEMAJUAN BELAJAR',
    completion: percent + '% selesai',
    resume: 'Lanjutkan',
    position: 'Mulai dari ' + percent + '%',
    reset: 'Mulai dari awal',
    save: 'Simpan catatan belajar hari ini di DraMap'
  } : korean ? {
    progress: '학습 진행률',
    completion: percent + '% 완료',
    resume: '계속하기',
    position: percent + '% 지점에서 시작',
    reset: '처음부터 다시',
    save: 'DraMap에 오늘의 학습 기록 저장'
  } : chinese ? {
    progress: '学习进度',
    completion: '已完成 ' + percent + '%',
    resume: '继续学习',
    position: '从 ' + percent + '% 处开始',
    reset: '从头开始',
    save: '将今天的学习记录保存到 DraMap'
  } : {
    progress: 'YOUR PROGRESS',
    completion: percent + '% complete',
    resume: 'Continue',
    position: 'Start from ' + percent + '%',
    reset: 'Start over',
    save: 'Save study day in DraMap'
  };
  var panel = document.createElement('section');
  panel.className = 'manga-entry';
  if (korean || chinese || indonesian) panel.lang = language;
  panel.innerHTML = '<div><span>' + copy.progress + '</span><strong>' + copy.completion +
    '</strong></div><div class="manga-entry-actions"><button type="button" data-manga-resume>' + copy.resume +
    '</button><button type="button" data-manga-position>' + copy.position +
    '</button><button type="button" data-manga-reset>' + copy.reset + '</button></div>';
  root.insertBefore(panel,root.querySelector('.reader-panel'));
  var routineToken = incoming.get('dramapRoutine');
  if (routineToken && !/^[0-9a-f-]{36}$/.test(routineToken)) routineToken = null;
  function navigate(params) {
    var query = new URLSearchParams(params);
    if (['en', 'ko-KR', 'zh-CN', 'id-ID'].includes(studyLanguage)) query.set('studyLanguage', studyLanguage);
    if (routineToken) query.set('dramapRoutine', routineToken);
    location.search = query.toString();
  }
  if (routineToken) {
    var returnButton = document.createElement('button');
    returnButton.type = 'button';
    returnButton.className = 'button red';
    returnButton.textContent = copy.save;
    if (korean || chinese || indonesian) returnButton.lang = language;
    returnButton.hidden = true;
    panel.insertAdjacentElement('afterend', returnButton);
    var returnParams = new URLSearchParams({
      source: 'web_routine', routineToken: routineToken, mangaLevel: course.replace(/_manga$/, '')
    });
    returnButton.onclick = function () {
      location.href = 'adventure3d2://learn?' + returnParams.toString();
    };
    var progressKey = 'dramapRoutineAnswered:' + routineToken;
    try { returnButton.hidden = sessionStorage.getItem(progressKey) !== '1'; } catch (_) {}
    function showReturn(event) {
      if (event.detail?.courseId !== course || !(event.detail.completedSteps > 0)) return;
      returnButton.hidden = false;
      try { sessionStorage.setItem(progressKey, '1'); } catch (_) {}
      window.removeEventListener('manga-progress', showReturn);
    }
    if (returnButton.hidden) window.addEventListener('manga-progress', showReturn);
  }
  function reader(){var node=root.querySelector('[data-reader]');node.hidden=false;root.querySelector('[data-quiz]').hidden=true;root.querySelector('[data-complete]').hidden=true;node.scrollIntoView({behavior:'smooth',block:'start'});}
  panel.querySelector('[data-manga-resume]').onclick=function(){if(done>0&&done<total){navigate(done%2?'resume=1':'view=manga');}else reader();};
  panel.querySelector('[data-manga-position]').onclick=function(){navigate(done?'resume=1':'view=manga');};
  panel.querySelector('[data-manga-reset]').onclick=function(){localStorage.setItem(key,'0');if(course==='n4_manga')localStorage.removeItem(key+'.extra');navigate('view=manga');};
  if(incoming.get('view')==='manga'){panel.hidden=true;reader();}
})();
