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
    const detail = slide.querySelector('.week-example details').cloneNode(true);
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
    '실수령액은 지급액과 공제액을 어떻게 계산한 값인가요?',
    '고정 지출과 변동 지출을 가른 기준을 짝이 찾을 수 있도록 설명하세요.',
    '같은 지출을 두 번 더하지 않으려면 무엇을 대조해야 할까요?',
    '잔액 계산에 필요한 항목을 원래 장의 표기 순서대로 적으세요.',
    '예산이 모자라면 어느 항목을 먼저 지킬지 이 장의 조건에서 근거를 찾으세요.',
    '시간 막대에서 일하는 시간과 휴게 시간이 몇 시간인지 근거를 짚으세요.',
    '시간당 금액을 비교하려면 각각 어떤 단위로 맞춰야 하나요?',
    '두 근무 안내를 비교하기 전에 꼭 물어야 할 정보는 무엇인가요?',
    '근무 시간과 통근 시간을 구분해 하루에 쓸 시간을 설명하세요.',
    '새로 확인한 조건이 처음 선택을 어떻게 바꿀 수 있는지 말해 보세요.',
    '그래프에서 두 교통비가 같은 지점과 다음 한 번을 이용할 때의 차이를 설명하세요.',
    '사용량이 기본 제공량을 넘었을 때 어느 두 금액을 더하나요?',
    '표시 가격 밖에서 함께 비교해야 할 비용이나 시간을 하나 짚으세요.',
    '두 선택 중 하나를 포기해야 하는 까닭을 원래 장의 조건에서 찾으세요.',
    '추가 확인할 조건과 그 답이 필요한 이유를 하나씩 적으세요.',
    '같은 선택을 뒷받침하는 서로 다른 근거 두 가지를 적으세요.',
    '바뀐 조건을 짚고 이전 선택을 유지할지 바꿀지 근거를 말해 보세요.'
  ];
  const reasons=["공제된 180,000원은 없어지는 돈이 아닙니다. 세금이나 보험료 등으로 먼저 빠져 이번 달 바로 쓸 돈에서는 제외합니다. 2,000,000원에서 한 번만 빼면 1,820,000원입니다.", "같은 항목도 계약과 사용 조건이 다르면 달리 나눌 수 있습니다. 매달 같은 대여료인지, 수도요금처럼 사용량에 따라 달라지는지 근거를 적습니다.", "빠뜨린 날짜·주와 중복 항목부터 대조합니다. 주별 네 금액의 합계와 교통 40,000원, 간식 50,000원의 합계가 모두 90,000원인지 확인합니다.", "두 항목을 함께 바꾸면 얼마가 어느 항목에서 달라졌는지 구별하기 어렵습니다. 여가만 20,000원 줄이면 잔액이 50,000원에서 70,000원으로 늘어납니다.", "저축을 줄이면 다음 달 이후에 쓸 여유가 작아집니다. 여가를 줄이면 이번 달 즐길 활동이 줄어듭니다. 이 예에서는 여가 40,000원을 조정해 수리비를 낸 뒤 10,000원을 남깁니다.", "하루 일한 시간과 주 합계가 모두 커집니다. 7시간에서 자유롭게 쓴 휴게 1시간을 빼면 하루 6시간, 주 3일은 18시간입니다. 휴게를 넣으면 21시간으로 잘못 셉니다.", "일주일에 일하는 날, 하루 근무시간, 왕복 시간과 비용도 비교합니다. 72,000원을 6시간으로 나눈 12,000원은 한 시간 금액이고 주 3일 합계는 216,000원입니다.", "어떤 질문에 대한 답인지 섞이거나 일부 회신을 놓치기 쉽습니다. 제공 여부부터 한 가지씩 묻고 조건과 금액은 다음 질문으로 남기세요.", "통근이 길어지면 잠이나 공부에 쓸 시간이 줄 수 있습니다. 편도 25분씩 하루 두 번, 주 3일이면 150분을 따로 잡아야 합니다.", "미확정인 토요일 근무를 확정으로 쓰면 일정이나 비용을 잘못 세울 수 있습니다. 작업복만 확인된 칸에 쓰고 토요일은 목요일에 다시 물을 항목입니다.", "15회보다 적게 타면 1회권이 더 저렴합니다. 예를 들어 12회는 24,000원으로 정기권보다 6,000원 적습니다. 15회는 같고 16회부터 정기권이 더 쌉니다.", "이번 달만 5 GB를 사용했다면 초과 2 GB에 4,000원을 더해 14,000원입니다. 평소 사용량과 다음 달 예상 비용을 비교한 뒤 변경을 결정합니다.", "교환이 불가능할 때 다시 사는 비용과 지연 시간을 따져야 합니다. 이 예의 표시 가격 차이는 4,000원이지만 교환 가능성의 값어치는 상황에 따라 달라집니다.", "추가 구매 전에 첫날 꼭 필요한 물품이 더 있는지, 예상 밖 비용은 없는지 살펴봅니다. 30,000원에서 12,000원과 8,000원을 빼면 10,000원이 남습니다.", "온라인 총액은 21,000원이고 가게가 1,000원 저렴합니다. 수령 가능일·교환 조건·가게에 가는 비용을 더 확인하면 선택이 달라질 수 있습니다.", "다른 사람이 비교할 수 있는 수치나 조건이 없기 때문입니다. B가 2,000원 저렴하며 내일 쓸 수 있다고 쓰면 가격과 기한을 각각 확인할 수 있습니다.", "이용 횟수가 줄어들면 월정액보다 개별 결제가 저렴해질 수 있습니다. 이번 달 교통 횟수로 두 금액을 먼저 다시 계산한 뒤 다음 달 출근 횟수도 확인합니다."];
  function attach(){
    const style=document.createElement('style');
    style.textContent='.joint-review{padding:.15em 0}.joint-review summary{cursor:pointer;display:inline-block;background:#193e67;color:white;padding:.42em .8em;border-radius:5px}.joint-review blockquote{background:#eef6fa;padding:.65em;margin:.4em 0}.joint-review details{margin-top:.6em}.joint-review details summary{background:#0c625d}.joint-review :is(p,b){font-size:1rem;line-height:1.65;overflow-wrap:anywhere}';
    document.head.append(style);
    const tabs=[...document.querySelectorAll('#choose-week button')];
    const slides=[...document.querySelectorAll('#slides .slide')];
    for(const [index,slide] of slides.entries()){
      const number=Number(tabs[index].dataset.week);
      const example=slide.querySelector('.week-example');
      const title=slide.querySelector('h3').textContent.trim();
      const source=[...slide.children].filter(el=>!['SMALL','H3'].includes(el.tagName)&&el!==example);
      const q=source.filter(el=>el.tagName==='P').at(-1);
      const lastQuestion=q.textContent.trim();
      source.splice(source.indexOf(q),1);
      const review=document.createElement('details');
      review.className='joint-review';
      review.innerHTML='<summary>같이 복습하자</summary><blockquote><b></b><details><summary>근거 보기</summary><p></p></details></blockquote>';
      review.querySelector('b').textContent=lastQuestion;
      review.querySelector('p').textContent=reasons[number-1];
      q.replaceWith(review);
      const url=new URL(location.pathname,location.href);
      url.searchParams.set('w',number);url.hash='slides';
      const related=[{label:'응용 · 교사 시범과 PC 짝 실습',url:'handout/class-w'+String(number).padStart(2,'0')+'.html#practice'}];
      for(const a of example.querySelectorAll('.week-links a')){
        const href=a.getAttribute('href');
        if(href&&!href.startsWith('#'))related.push({label:a.textContent.replace(/^\d+주 유인물$/,'응용 · 기존 유인물'),url:href});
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
