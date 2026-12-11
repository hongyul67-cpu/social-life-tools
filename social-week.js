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
