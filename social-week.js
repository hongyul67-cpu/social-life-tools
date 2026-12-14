(() => {
  const tabs = [...document.querySelectorAll('#choose-week button')];
  const quizzes = [...document.querySelectorAll('#practice .quick')];
  const slides = [...document.querySelectorAll('#slides .slide')];
  const support = document.createElement('div');
  support.className = 'week-support';
  document.querySelector('#practice').append(support);

  function select(index) {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-pressed', String(i === index));
      quizzes[i].hidden = i !== index;
    });
    const slide = slides[index];
    const nav = slide.querySelector('.week-links').cloneNode(true);
    const back = nav.querySelector('[href="#practice"]');
    back.href = '#slides';
    back.textContent = '시범 다시 보기';
    const detail = slide.querySelector('details').cloneNode(true);
    detail.open = false;
    support.replaceChildren(detail, slide.querySelector('.week-example > p:last-of-type').cloneNode(true), nav);
  }
  function setLocation(index) {
    const url = new URL(location.href);
    url.searchParams.set('w', tabs[index].dataset.week);
    history.replaceState(null, '', url);
    const plan = document.querySelector('a.lnav-plan');
    if (plan) plan.hash = 'w' + tabs[index].dataset.week;
  }
  document.addEventListener('lessonweek', event => select(event.detail));
  tabs.forEach((tab, index) => tab.addEventListener('click', () => {
    showSlide(index);
    setLocation(index);
  }));
  for (const id of ['prev', 'next']) {
    document.getElementById(id).addEventListener('click', event => {
      if (event.isTrusted) setLocation(slides.findIndex(slide => !slide.hidden));
    });
  }
  const week = new URLSearchParams(location.search).get('w');
  const index = tabs.findIndex(tab => tab.dataset.week === week);
  showSlide(Math.max(index, 0));
})();

/* 교사가 실제로 설명하는 장을 그대로 학생 기록·인쇄의 시작점으로 사용한다. */
(() => {
  const currentScriptURL=document.currentScript.src;
  const labels=[
    '시범의 지급·공제·실수령액에서 어떤 두 수를 계산했는지 적으세요.',
    '고정 지출과 변동 지출을 가른 기준을 짝이 찾을 수 있도록 설명하세요.',
    '같은 지출을 두 번 더하지 않으려면 무엇을 대조해야 할까요?',
    '잔액 계산에 필요한 항목을 원래 장의 표기 순서대로 적으세요.',
    '예산이 모자라면 어느 항목을 먼저 지킬지 이 장의 조건에서 근거를 찾으세요.',
    '시간 막대에서 일하는 시간과 휴게 시간이 몇 시간인지 근거를 짚으세요.',
    '시간당 금액을 비교하려면 각각 어떤 단위로 맞춰야 하나요?',
    '두 근무 안내를 비교하기 전에 꼭 물어야 할 정보는 무엇인가요?',
    '근무 시간과 통근 시간을 구분해 하루에 쓸 시간을 설명하세요.',
    '새로 확인한 조건이 처음 선택을 어떻게 바꿀 수 있는지 말해 보세요.',
    '그래프에서 두 교통비가 같은 지점과 그 다음 타는 날의 차이를 설명하세요.',
    '사용량이 기본 제공량을 넘었을 때 어느 두 금액을 더하나요?',
    '표시 가격 밖에서 함께 비교해야 할 비용이나 시간을 하나 짚으세요.',
    '두 선택 중 하나를 포기해야 하는 까닭을 원래 장의 조건에서 찾으세요.',
    '추가 확인할 조건과 그 답이 필요한 이유를 하나씩 적으세요.',
    '같은 선택을 뒷받침하는 서로 다른 근거 두 가지를 적으세요.',
    '바뀐 조건을 짚고 이전 선택을 유지할지 바꿀지 근거를 말해 보세요.'
  ];
  function attach(){
    const tabs=[...document.querySelectorAll('#choose-week button')];
    const slides=[...document.querySelectorAll('#slides .slide')];
    for(const [index,slide] of slides.entries()){
      const number=Number(tabs[index].dataset.week);
      const example=slide.querySelector('.week-example');
      const title=slide.querySelector('h3').textContent.trim();
      const source=[...slide.children].filter(el=>!['SMALL','H3'].includes(el.tagName)&&el!==example);
      const lastQuestion=source.filter(el=>el.tagName==='P').at(-1)?.textContent.trim();
      const url=new URL(location.pathname,location.href);
      url.searchParams.set('w',number);url.hash='slides';
      const related=[{label:'새 사례로 적용 · 교사 시범과 PC 짝 실습',url:'handout/class-w'+String(number).padStart(2,'0')+'.html#practice'}];
      for(const a of example.querySelectorAll('.week-links a')){
        const href=a.getAttribute('href');
        if(href&&!href.startsWith('#'))related.push({label:a.textContent.replace(/^\d+주 유인물$/,'적용 사례 · 기존 유인물'),url:href});
      }
      const current=!slide.hidden;
      if(window.SlideActivity.mount({title,source,url:url.href,anchor:example,current,items:related,
        key:'social-life/'+location.pathname.split('/').pop()+'/'+title,
        questions:[lastQuestion||title,labels[number-1]]}))break;
    }
  }
  if(window.SlideActivity)attach();
  else{
    const script=document.createElement('script');
    script.src=location.protocol==='file:'?new URL('../links/slide-activity.js',currentScriptURL).href:'https://hongyul67-cpu.github.io/links/slide-activity.js';
    script.onload=attach;
    document.head.append(script);
  }
})();
