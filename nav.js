/* 공통 메뉴 내용: 페이지마다 이미 있는 메뉴 창(#ix-menu 또는 #mm) 안을 같은 모양으로 바꿈 */
(function () {
  var file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var isMain = file === 'index.html' || file === '';
  var P = [
    ['work-01.html', 'AI Privacy', 'Concept'],
    ['work-02.html', 'SENSE', 'UX research'],
    ['work-03.html', 'Lotte Web', 'Web'],
    ['work-04.html', 'Land-it', 'Web']
  ];
  var cur = isMain ? 'home' : file === 'about.html' ? 'about' : /^work-0\d\.html$/.test(file) ? 'work' : '';
  function link(k, mainAttr, other) { return isMain ? mainAttr : 'href="' + other + '"'; }
  var rows = [
    ['home', 'Home', link('home', 'href="#" data-nv-top="1"', 'index.html')],
    ['work', 'Work', link('work', 'href="#" data-t="ix-works"', 'index.html#works')],
    ['about', 'About', 'href="about.html"'],
    ['contact', 'Contact', file === 'about.html' ? 'href="#contact"' : link('contact', 'href="#" data-t="foot"', 'index.html#contact')]
  ];
  var html = '<div class="nv">' +
    '<div class="nv-bar"><span><b>//</b> Navigation</span><span>Iseo Kim / 2027</span></div>' +
    '<ol class="nv-list">' + rows.map(function (r, i) {
      var on = r[0] === cur;
      var sub = r[0] === 'work' ? '<div class="nv-sub">' + P.map(function (p, j) {
        return '<a href="' + p[0] + '"' + (p[0] === file ? ' class="nv-cur" aria-current="page"' : '') + '><span>//0' + (j + 1) + ' ' + p[2] + '</span><strong>' + p[1] + '</strong></a>';
      }).join('') + '</div>' : '';
      return '<li class="nv-row' + (r[0] === 'work' ? ' nv-work' : '') + (on ? ' nv-cur' : '') + '"><a ' + r[2] + (on ? ' aria-current="page"' : '') + '>' +
        '<span class="nv-n">//0' + (i + 1) + '</span><span class="nv-w">' + r[1] + '</span><span class="nv-s">' + (on ? 'Current' : 'Open') + '<i>↗</i></span></a>' + sub + '</li>';
    }).join('') + '</ol>' +
    '<div class="nv-bar"><span>UI/UX Designer / Portfolio 2027</span><span>Seoul / KR</span></div></div>';

  function fill() {
    var box = document.getElementById('ix-menu') || document.getElementById('mm');
    if (!box) { setTimeout(fill, 150); return; }
    if (box.querySelector('.nv')) return;
    var keep = document.createElement('div'); keep.className = 'nv-old'; keep.hidden = true;
    while (box.firstChild) keep.appendChild(box.firstChild);
    box.appendChild(keep);
    box.insertAdjacentHTML('beforeend', html);
    box.classList.add('nv-host');
    // 메인의 Home: 맨 위로
    box.addEventListener('click', function (e) {
      var a = e.target.closest('a[data-nv-top]'); if (!a) return;
      e.preventDefault();
      var mb = document.getElementById('ix-mb'); if (mb && document.body.classList.contains('ix-menu')) mb.click();
      setTimeout(function () { window.scrollTo({ top: 0, behavior: 'smooth' }); }, 250);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill); else fill();
})();
