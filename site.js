/* слайдер «Было – стало»: ручка и переключатель трёх пар */
(function () {
  var ba = document.querySelector('.ba');
  if (!ba) return;
  var range = ba.querySelector('.ba-range'), after = ba.querySelector('.ba-after'), before = ba.querySelector('.ba-before img');
  var alt = {
    sanuzel: ['Санузел до уборки: налёт на унитазе и плитке', 'Санузел после уборки: белая раковина и унитаз, чистая плитка'],
    moyka: ['Кухонная мойка до уборки: налёт и вещи на сушилке', 'Кухонная мойка после уборки: блестящая сталь, пустая сушилка'],
    shkaf: ['Шкаф под раковиной до уборки: газеты и грязь на дне', 'Шкаф под раковиной после уборки: чистое дно и дверца']
  };
  function set(v) { ba.style.setProperty('--pos', v + '%'); }
  range.addEventListener('input', function () { set(range.value); });
  document.querySelectorAll('.pair').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.dataset.pair;
      document.querySelectorAll('.pair').forEach(function (x) { var on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      before.src = 'assets/ba-' + k + '-do.webp'; before.alt = alt[k][0];
      after.src = 'assets/ba-' + k + '-posle.webp'; after.alt = alt[k][1];
      range.value = 50; set(50);
    });
  });
})();

/* мобильная панель появляется, когда кнопки первого экрана ушли из вида, и прячется у контактов */
(function () {
  var dock = document.querySelector('.dock'), hero = document.querySelector('.hero .actions'), end = document.querySelector('#kontakty');
  if (!dock || !hero || !('IntersectionObserver' in window)) { if (dock) dock.classList.add('on'); return; }
  var heroOut = false, endIn = false;
  function set() { dock.classList.toggle('on', heroOut && !endIn); }
  new IntersectionObserver(function (e) { heroOut = !e[0].isIntersecting && e[0].boundingClientRect.top < 0; set(); }).observe(hero);
  new IntersectionObserver(function (e) { endIn = e[0].isIntersecting; set(); }).observe(end);
})();
