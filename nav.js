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
    ['work', 'Work', ''],
    ['about', 'About', 'href="about.html"'],
    ['contact', 'Contact', file === 'about.html' ? 'href="#contact"' : link('contact', 'href="#" data-t="foot"', 'index.html#contact')]
  ];
  var html = '<div class="nv">' +
    '<div class="nv-bar"><span>// Navigation</span><span>Iseo Kim / 2027</span></div>' +
    '<ol class="nv-list">' + rows.map(function (r, i) {
      var on = r[0] === cur;
      var isWork = r[0] === 'work', tag = isWork ? 'button' : 'a';
      var sub = isWork ? '<div class="nv-sub" id="nv-sub">' + P.map(function (p, j) {
        return '<a href="' + p[0] + '"' + (p[0] === file ? ' class="nv-cur" aria-current="page"' : '') + '><span>//0' + (j + 1) + ' ' + p[2] + '</span><strong>' + p[1] + '</strong></a>';
      }).join('') + '</div>' : '';
      return '<li class="nv-row' + (isWork ? ' nv-work' : '') + (on ? ' nv-cur' : '') + '" style="--i:' + i + '">' +
        '<' + tag + ' class="nv-a" ' + (isWork ? 'type="button" aria-expanded="false" aria-controls="nv-sub"' : r[2] + (on ? ' aria-current="page"' : '')) + '>' +
        '<span class="nv-n">//0' + (i + 1) + '</span><span class="nv-w">' + r[1] + '</span><span class="nv-s"><b>' + (on ? 'Current' : 'Open') + '</b>' +
        '<svg viewBox="0 0 9 9" aria-hidden="true"><path d="M.5 8.5l8-8M2 .5h6.5V7"/></svg></span></' + tag + '>' + sub + '</li>';
    }).join('') + '</ol>' +
    '<div class="nv-bar"><span>UI/UX Designer / Portfolio 2027</span><span>Seoul / KR</span></div></div>';

  // WORK: 누르면 프로젝트 네 개가 펼쳐지고, 다시 누르면 접힘. 컴퓨터에서는 마우스를 올려도 펼쳐짐
  function work(box) {
    var nv = box.querySelector('.nv'), row = nv.querySelector('.nv-work'), btn = row.querySelector('.nv-a');
    var open = false, pinned = false, at = 0;
    function set(on) { open = on; nv.classList.toggle('nv-on', on); btn.setAttribute('aria-expanded', on ? 'true' : 'false'); }
    row.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && !open) { at = Date.now(); set(true); } });
    row.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && !pinned) set(false); });
    btn.addEventListener('click', function (e) {
      if (e.detail && open && !pinned && Date.now() - at < 700) { pinned = true; return; } // 마우스가 닿아 막 열린 순간의 클릭은 닫지 않고 열어 둠
      pinned = !open; set(!open);
    });
    // 메뉴 창이 열리고 닫힐 때: 줄이 차례로 나오고, 닫으면 처음 모양으로
    function sync() {
      var on = box.classList.contains('op') || (box.id === 'ix-menu' && document.body.classList.contains('ix-menu'));
      if (on === nv.classList.contains('nv-in')) return;
      nv.classList.toggle('nv-in', on);
      if (on) box.scrollTop = 0; else setTimeout(function () { if (!nv.classList.contains('nv-in')) { pinned = false; set(false); } }, 450);
    }
    // 키보드: 메뉴가 열려 있으면 Tab이 닫기 버튼과 메뉴 안에서만 돌게 (뒤 페이지로 빠지지 않게)
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab' || !nv.classList.contains('nv-in')) return;
      var list = [].slice.call(nv.querySelectorAll('.nv-a, .nv-sub a')).filter(function (x) { return open || !x.closest('.nv-sub'); });
      var mb = document.getElementById('ix-mb') || document.getElementById('mb'); if (mb) list.unshift(mb);
      var k = list.indexOf(document.activeElement);
      e.preventDefault(); list[(k + (e.shiftKey ? -1 : 1) + list.length) % list.length].focus();
    }, true);
    var mo = new MutationObserver(sync), o = { attributes: true, attributeFilter: ['class'] };
    mo.observe(box, o); mo.observe(document.body, o); sync();
  }

  function fill() {
    var box = document.getElementById('ix-menu') || document.getElementById('mm');
    if (!box) { setTimeout(fill, 150); return; }
    if (box.querySelector('.nv')) return;
    var keep = document.createElement('div'); keep.className = 'nv-old'; keep.hidden = true;
    while (box.firstChild) keep.appendChild(box.firstChild);
    box.appendChild(keep);
    box.insertAdjacentHTML('beforeend', html);
    box.classList.add('nv-host');
    work(box);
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
