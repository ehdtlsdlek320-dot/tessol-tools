window.__TESSOL_WIKI_DATA={"home":"/wiki/home","groups":[{"id":"glossary","name":"용어 사전","hub":"/wiki/glossary"}],"ppl":{"jung":{"@type":"Person","name":"정광호","jobTitle":"계측기사업부 총괄 차장","worksFor":{"@id":"https://www.tessol.com/#organization"}},"seol":{"@type":"Person","name":"설대환","jobTitle":"교정사업부 교정1팀 팀장","worksFor":{"@id":"https://www.tessol.com/#organization"}},"han":{"@type":"Person","name":"한동엽","jobTitle":"교정사업부 교정2팀 팀장","worksFor":{"@id":"https://www.tessol.com/#organization"}},"seo":{"@type":"Person","name":"서상덕","jobTitle":"교정사업부 교정3팀 팀장","worksFor":{"@id":"https://www.tessol.com/#organization"}},"yang":{"@type":"Person","name":"양도현","jobTitle":"밸리데이션사업부 총괄","worksFor":{"@id":"https://www.tessol.com/#organization"}},"jeon":{"@type":"Person","name":"전일남","jobTitle":"밸리데이션사업부 부팀장","worksFor":{"@id":"https://www.tessol.com/#organization"}},"park":{"@type":"Person","name":"박소현","jobTitle":"마케팅팀 에디터","worksFor":{"@id":"https://www.tessol.com/#organization"}},"kim":{"@type":"Person","name":"김동신","jobTitle":"마케팅팀 팀장","worksFor":{"@id":"https://www.tessol.com/#organization"}}},"docs":[{"u":"/wiki/glossary/mean-kinetic-temperature","t":"평균 동적 온도(MKT)","nav":"평균 동적 온도(MKT)","g":"glossary","s":"온도 변동이 의약품 분해에 준 영향을 하나의 온도로 나타낸 값","k":"MKT mean kinetic temperature 평균 운동 온도 USP 1079.2 활성화 에너지 83.144","d":"2026-12-05","p":"2026-12-05","a":"yang","type":"term","term":"평균 동적 온도"},{"u":"/wiki/glossary/test-uncertainty-ratio","t":"교정 정확도 비율(TUR)","nav":"교정 정확도 비율(TUR)","g":"glossary","s":"측정기 허용오차를 교정 불확도와 비교한 비율, 보통 4:1 이상","k":"TUR test uncertainty ratio TAR 4:1 Z540.3 교정 불확도 허용오차","d":"2026-12-05","p":"2026-12-05","a":"seol","type":"term","term":"교정 정확도 비율"},{"u":"/wiki/glossary/dew-point","t":"노점(이슬점)","nav":"노점(이슬점)","g":"glossary","s":"공기를 식혔을 때 수증기가 물방울로 맺히기 시작하는 온도","k":"노점 이슬점 dew point 서리점 결로 상대습도 Magnus","d":"2026-12-05","p":"2026-12-05","a":"seol","type":"term","term":"노점"}]};
/* 테솔 기술 위키(/wiki/) 화면 보강: 좌측 문서 메뉴, 목차, 위키 검색, 위치 표시, H1, 구조화 데이터 (2026-12-05).
   본문·링크는 CMS 페이지 빌더가 서버 HTML로 내보내고, 이 스크립트는 편의 기능만 더한다. 데이터 W는 build.py가 앞에 붙인다. */
(function () {
  if (window.__TESSOL_WIKI) return; window.__TESSOL_WIKI = '1';
  var W = window.__TESSOL_WIKI_DATA; if (!W) return;
  var ORG = 'https://www.tessol.com/#organization';
  function norm(s) { return String(s || '').toLowerCase().replace(/[\s\-_·.,()\/]+/g, ''); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function path() { return (window.__TW_PATH || location.pathname).replace(/\/+$/, '') || '/'; }
  function grp(id) { for (var i = 0; i < W.groups.length; i++) if (W.groups[i].id === id) return W.groups[i]; return null; }
  function docAt(p) { for (var i = 0; i < W.docs.length; i++) if (W.docs[i].u === p) return W.docs[i]; return null; }
  function grpAt(p) { for (var i = 0; i < W.groups.length; i++) if (W.groups[i].hub === p) return W.groups[i]; return null; }

  var CSS = [
    'html.t-wiki .page-builder-view__body{padding:0!important}',
    '.tw-lay{display:grid;grid-template-columns:232px minmax(0,780px) 200px;gap:48px;max-width:1360px;margin:0 auto;padding:32px 24px 0;box-sizing:border-box;align-items:start}',
    '.tw-lay.tw-hub{grid-template-columns:232px minmax(0,900px)}',
    '#content .tw-main .editorjs-content a:not(.tessol-mixed__cta){color:#0b4ea2!important;text-decoration:none!important}.tw-main .editorjs-content a:not(.tessol-mixed__cta):hover{text-decoration:underline!important}',
    '.tw-main{min-width:0}',
    '#content .tw-main .editorjs-content>.tessol-section>.container{max-width:none!important;width:auto!important;padding:0!important;margin:0!important}',
    '#content .tw-main .tessol-faq{margin:0 0 1.5rem!important}.tw-main table{table-layout:auto!important}.tw-main table td{text-align:left!important;font-weight:400!important;width:auto!important;min-width:0!important}.tw-main table :is(th,td)::before,#content .tw-main table :is(th,td)::after{content:none!important}',
    '#content .tw-main .editorjs-content>.tessol-section{padding-top:0!important;padding-bottom:0!important;margin:0!important;background:none!important}',
    '#content .tw-main .editorjs-content>.tessol-section>.container>p,#content .tw-main .editorjs-content>.tessol-section>.container>:is(ul,ol)>li{font-size:1.125rem;line-height:1.85;color:#1f2933;word-break:keep-all;overflow-wrap:break-word}',
    '#content .tw-main .editorjs-content>.tessol-section>.container>:is(p,ul,ol,table){margin:0 0 1.25rem!important}',
    '#content .tw-main .editorjs-content :is(ol,ul):not(.faq){padding-left:1.625rem!important}.tw-main .editorjs-content ol:not(.faq)>li{list-style:decimal!important}.tw-main .editorjs-content ul:not(.faq)>li{list-style:disc!important}.tw-main .editorjs-content :is(ol,ul):not(.faq)>li{display:list-item!important;margin:.375rem 0!important;padding-left:.25rem!important}.tw-main .editorjs-content :is(ol,ul):not(.faq)>li::before{content:none!important}',
    '#content .tw-main h1.tw-h1{font-size:2.125rem!important;line-height:1.35!important;font-weight:700!important;letter-spacing:-.02em!important;color:#0E1A24!important;margin:.75rem 0 .875rem!important;word-break:keep-all;text-wrap:balance}',
    '#content .tw-main .editorjs-content h2.ej-heading{font-size:1.5rem!important;line-height:1.4!important;font-weight:700!important;color:#0E1A24!important;margin:2.75rem 0 .875rem!important;scroll-margin-top:110px;word-break:keep-all}',
    '#content .tw-main .editorjs-content h3{font-size:1.25rem!important;margin:2rem 0 .625rem!important;scroll-margin-top:110px}',
    '#content .tw-main p.tw-meta{font-size:.8125rem!important;line-height:1.6!important;color:#5b6670!important;padding-bottom:1.125rem;border-bottom:1px solid #e3e7ea;margin-bottom:1.5rem!important}',
    '#content .tw-main p.tw-ans{padding-left:1rem;border-left:3px solid #0E1A24}',
    '#content .tw-main table{width:100%!important;border-collapse:collapse!important;border:0!important;border-top:1px solid #9aa7b5!important;box-shadow:none!important;border-radius:0!important;font-size:.9375rem!important}',
    '#content .tw-main table :is(th,td){border:0!important;border-bottom:1px solid #e3e7ea!important;padding:.75rem .875rem!important;text-align:left;vertical-align:top;line-height:1.6!important;color:#1f2933!important;background:#fff!important;border-radius:0!important}',
    '#content .tw-main table tr:first-child th,#content .tw-main table thead th{background:#e8eef4!important;font-weight:700!important;color:#0E1A24!important;border-bottom:1px solid #c9d2dc!important}',
    '#content .tw-main .tessol-mixed{display:grid!important;grid-template-columns:120px minmax(0,1fr)!important;gap:1.25rem!important;align-items:center!important;padding:1.25rem 0!important;margin:1.5rem 0!important;border-top:1px solid #e3e7ea!important;border-bottom:1px solid #e3e7ea!important;background:none!important;box-shadow:none!important;border-radius:0!important}',
    '#content .tw-main .tessol-mixed .tessol-mixed__media{grid-column:1!important;grid-row:1!important;max-width:120px!important;margin:0!important;border-radius:0!important;background:#fff!important}',
    '#content .tw-main .tessol-mixed .tessol-mixed__media img{width:100%!important;height:auto!important;object-fit:contain!important;border-radius:0!important}',
    '#content .tw-main .tessol-mixed .tessol-mixed__copy{grid-column:2!important;grid-row:1!important;padding:0!important;margin:0!important}',
    '#content .tw-main .tessol-mixed .tessol-mixed__title{font-weight:700!important;font-size:1.0625rem!important;margin:0 0 .25rem!important;color:#0E1A24!important}',
    '#content .tw-main .tessol-mixed .tessol-mixed__text{font-size:.9375rem!important;line-height:1.6!important;color:#4a5560!important;margin:0 0 .5rem!important}',
    '#content .tw-main .tessol-mixed .tessol-mixed__cta{background:none!important;color:#0b4ea2!important;padding:0!important;border:0!important;box-shadow:none!important;font-weight:500!important}',
    '#content .tw-main table.editorjs-table :is(th,td){width:auto!important;text-align:left!important;border-left:0!important;border-right:0!important;box-shadow:none!important;background-image:none!important}#content .tw-main table.editorjs-table td{background:#fff!important;font-weight:400!important}',
    'html.t-wiki #content .tw-main .editorjs-content>.tessol-section>.container>:is(h2,h3)+p{font-size:1.125rem!important;font-weight:400!important;color:#1f2933!important;line-height:1.85!important;letter-spacing:0!important}',
    'html.t-wiki #content .tw-main ul.t-lc{display:block!important;grid-template-columns:none!important;gap:0!important;padding:0!important;margin:0 0 1.5rem!important;list-style:none!important;border-top:1px solid #e3e7ea}',
    'html.t-wiki #content .tw-main ul.t-lc>li{display:block!important;list-style:none!important;margin:0!important;padding:0!important;border-bottom:1px solid #e3e7ea!important;width:auto!important;transform:none!important;opacity:1!important;animation:none!important}',
    'html.t-wiki #content .tw-main ul.t-lc a.t-card{display:block!important;padding:.75rem 0!important;margin:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;background:none!important;transform:none!important;height:auto!important;min-height:0!important}',
    'html.t-wiki #content .tw-main ul.t-lc a.t-card::before,html.t-wiki #content .tw-main ul.t-lc a.t-card::after{content:none!important}html.t-wiki #content .tw-main ul.t-lc .t-th{display:none!important}',
    'html.t-wiki #content .tw-main ul.t-lc .t-bd{display:block!important;padding:0!important;background:none!important}html.t-wiki #content .tw-main ul.t-lc .t-tt{display:block!important;font-size:1.0625rem!important;font-weight:500!important;color:#0b4ea2!important;line-height:1.5!important;margin:0!important;-webkit-line-clamp:unset!important}',
    'html.t-wiki #content .tw-main ul.t-lc .t-ds{display:-webkit-box!important;-webkit-box-orient:vertical;-webkit-line-clamp:1!important;overflow:hidden;font-size:.875rem!important;color:#6b7785!important;line-height:1.6!important;margin:.125rem 0 0!important}html.t-wiki #content .tw-main ul.t-lc a.t-card:hover .t-tt{text-decoration:underline!important}',
    '.tw-crumb{font-size:.8125rem;color:#5b6670;line-height:1.5}.tw-crumb a{color:#5b6670;text-decoration:none}.tw-crumb a:hover{color:#0E1A24;text-decoration:underline}.tw-crumb i{font-style:normal;color:#b4bcc6;margin:0 .4375rem}',
    '.tw-side{position:sticky;top:96px;max-height:calc(100vh - 112px);overflow:auto;font-size:.875rem;border-right:1px solid #e3e7ea;padding:0 16px 24px 0}',
    '.tw-side h4{font-size:.75rem;font-weight:700;color:#5b6670;letter-spacing:.02em;margin:1.25rem 0 .375rem;text-transform:uppercase}',
    '.tw-side a{display:block;padding:.375rem 0 .375rem .75rem;color:#1f2933;text-decoration:none;border-left:2px solid transparent;line-height:1.45}',
    '.tw-side a:hover{color:#0b4ea2}.tw-side a.on{border-left-color:#0E1A24;color:#0E1A24;font-weight:700}',
    '.tw-toc{position:sticky;top:96px;font-size:.8125rem}',
    '.tw-toc b{display:block;color:#5b6670;margin-bottom:.5rem;font-weight:700}',
    '.tw-toc a.tw-tl{display:block;color:#3d4954;padding:.3125rem 0 .3125rem .75rem;border-left:1px solid #e3e7ea;line-height:1.45;text-decoration:none}',
    '.tw-toc a.tw-tl.on{border-left:2px solid #0E1A24;padding-left:calc(.75rem - 1px);color:#0E1A24;font-weight:700}',
    '.tw-help{margin-top:1.5rem;padding-top:.875rem;border-top:1px solid #e3e7ea;color:#3d4954;line-height:1.6}.tw-help a{display:block;color:#0b4ea2;font-weight:500;padding:.25rem 0;text-decoration:none}',
    '.tw-s{position:relative;display:flex;border:1px solid #9aa7b5;height:38px;background:#fff;margin-bottom:.5rem}',
    '.tw-s input{flex:1;min-width:0;border:0;padding:0 .625rem;font:inherit;font-size:.8125rem;outline:0;color:#1f2933;background:none}',
    '.tw-s button{width:52px;border:0;background:#0E1A24;color:#fff;font:inherit;font-size:.8125rem;cursor:pointer}',
    '.tw-s.tw-big{height:46px;max-width:640px;margin:1.25rem 0 2rem}.tw-s.tw-big input{font-size:.9375rem;padding:0 .875rem}.tw-s.tw-big button{width:84px;font-size:.9375rem}',
    '.tw-r{position:absolute;left:-1px;right:-1px;top:100%;background:#fff;border:1px solid #9aa7b5;border-top:0;z-index:50;max-height:360px;overflow:auto;display:none}',
    '.tw-r.open{display:block}.tw-r a{display:block;padding:.5rem .75rem;color:#1f2933!important;text-decoration:none!important;text-decoration:none;border-top:1px solid #eef1f4;line-height:1.45;font-size:.875rem}',
    '.tw-r a small{display:block;color:#6b7785;font-size:.75rem}.tw-r a.sel,.tw-r a:hover{background:#f3f6f9}',
    '.tw-r p{padding:.625rem .75rem;margin:0;color:#5b6670;font-size:.8125rem;line-height:1.6}.tw-r p a{display:inline;padding:0;border:0;color:#0b4ea2}',
    '.tw-mbar{display:none}',
    '@media (max-width:1199px){.tw-lay{grid-template-columns:220px minmax(0,1fr);gap:36px}.tw-toc{display:none}}',
    '@media (max-width:767px){html.t-wiki #content .tw-main .editorjs-content>.tessol-section>.container>:is(h2,h3)+p{font-size:1.0625rem!important}.tw-lay,.tw-lay.tw-hub{display:block;padding:0 16px}.tw-side,.tw-toc{display:none;position:static;max-height:none;border:0;padding:0}',
    '.tw-mbar{display:flex;position:sticky;top:var(--tw-top,56px);z-index:40;background:#fff;border-bottom:1px solid #c9d2dc;margin:0 -16px 0}',
    '.tw-mbar button{flex:1;border:0;background:none;padding:.75rem 1rem;font:inherit;font-size:.875rem;font-weight:500;text-align:left;color:#0E1A24}.tw-mbar button+button{border-left:1px solid #e3e7ea}',
    '.tw-lay.m-side .tw-side,.tw-lay.m-toc .tw-toc{display:block;padding:1rem 0;border-bottom:1px solid #e3e7ea}',
    '.tw-crumb{margin-top:1rem}.tw-crumb span[aria-current],.tw-crumb i:last-of-type{display:none}.tw-main h1.tw-h1{font-size:1.5625rem!important}.tw-main .editorjs-content h2.ej-heading{font-size:1.3125rem!important;margin-top:2.25rem!important}',
    '#content .tw-main .editorjs-content>.tessol-section>.container>p,#content .tw-main .editorjs-content>.tessol-section>.container>:is(ul,ol)>li{font-size:1.0625rem}',
    '#content .tw-main table{display:block;overflow-x:auto}.tw-main .tessol-mixed{grid-template-columns:72px minmax(0,1fr)!important}.tw-main .tessol-mixed .tessol-mixed__media{max-width:72px!important}}'
  ].join('');

  function search(q) {
    var n = norm(q); if (!n) return [];
    var out = [];
    W.docs.forEach(function (d) {
      var t = norm(d.t), k = norm(d.k || ''), s = norm(d.s || ''), sc = 0;
      if (t === n) sc = 100; else if (t.indexOf(n) >= 0) sc = 60; else if (k.indexOf(n) >= 0) sc = 40; else if (s.indexOf(n) >= 0) sc = 20;
      else { var ws = String(q).toLowerCase().split(/\s+/).filter(Boolean), hit = 0; ws.forEach(function (w) { w = norm(w); if (w && (t + k + s).indexOf(w) >= 0) hit++; }); if (hit === ws.length) sc = 10 + hit; }
      if (sc) out.push([sc, d]);
    });
    out.sort(function (a, b) { return b[0] - a[0]; });
    return out.slice(0, 8).map(function (x) { return x[1]; });
  }
  function searchBox(big) {
    var f = document.createElement('form'); f.className = 'tw-s' + (big ? ' tw-big' : ''); f.setAttribute('role', 'search');
    f.innerHTML = '<input type="search" aria-label="기술 위키 검색" autocomplete="off" placeholder="' + (big ? '모델명, 오류 문구, 용어로 찾기' : '위키 검색') + '"><button type="submit">검색</button><div class="tw-r" role="listbox"></div>';
    var inp = f.querySelector('input'), box = f.querySelector('.tw-r'), sel = -1, res = [];
    function draw() {
      res = search(inp.value); sel = -1;
      if (!inp.value.trim()) { box.className = 'tw-r'; box.innerHTML = ''; return; }
      box.innerHTML = res.length ? res.map(function (d) { var g = grp(d.g); return '<a href="' + d.u + '">' + esc(d.t) + '<small>' + esc(g ? g.name : '') + '</small></a>'; }).join('')
        : '<p>찾는 문서가 없습니다. <a href="/support/quote">기술 문의 남기기</a>로 알려 주시면 엔지니어가 답변합니다.</p>';
      box.className = 'tw-r open';
    }
    inp.addEventListener('input', draw);
    inp.addEventListener('keydown', function (e) {
      var as = box.querySelectorAll('a[href^="/wiki"]'); if (!as.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + as.length) % as.length; as.forEach(function (a, i) { a.className = i === sel ? 'sel' : ''; }); }
      if (e.key === 'Escape') { box.className = 'tw-r'; }
    });
    f.addEventListener('submit', function (e) { e.preventDefault(); draw(); var t = res[sel >= 0 ? sel : 0]; if (t) location.href = t.u; });
    document.addEventListener('click', function (e) { if (!f.contains(e.target)) box.className = 'tw-r'; });
    return f;
  }

  function crumbs(doc, g) {
    var c = [['홈', '/'], ['기술 위키', W.home]];
    if (g && g.hub !== W.home) c.push([g.name, g.hub]);
    if (doc) c.push([doc.t, doc.u]);
    return c;
  }

  function run() {
    var p = path(); if (!/^\/wiki(\/|$)/.test(p)) return;
    var body = document.querySelector('.page-builder-view__body'), root = body && body.querySelector('.editorjs-content');
    if (!root || body.querySelector('.tw-lay')) return;
    document.documentElement.classList.add('t-wiki');
    if (!document.getElementById('tw-css')) { var st = document.createElement('style'); st.id = 'tw-css'; st.textContent = CSS; document.head.appendChild(st); }
    var doc = docAt(p), isHome = p === W.home, g = isHome ? null : (doc ? grp(doc.g) : grpAt(p)), isHub = isHome || (!doc && !!g);

    var lay = document.createElement('div'); lay.className = 'tw-lay' + (isHub ? ' tw-hub' : '');
    var side = document.createElement('aside'), main = document.createElement('div'), toc = document.createElement('aside');
    side.className = 'tw-side'; side.setAttribute('aria-label', '위키 문서 메뉴'); main.className = 'tw-main'; toc.className = 'tw-toc'; toc.setAttribute('aria-label', '이 문서 목차');
    body.insertBefore(lay, root); main.appendChild(root); lay.appendChild(side); lay.appendChild(main); if (!isHub) lay.appendChild(toc);

    // 제목 → H1, 위치 표시
    var t = root.querySelector('h1, h2.ej-heading, h2');
    if (t && t.tagName !== 'H1' && !document.querySelector('h1')) { var h1 = document.createElement('h1'); h1.innerHTML = t.innerHTML; t.parentNode.replaceChild(h1, t); t = h1; }
    if (t) t.classList.add('tw-h1');
    Array.prototype.forEach.call(root.querySelectorAll(':scope>.tessol-section>.container'), function (c) { c.style.setProperty('padding-top', '0', 'important'); c.style.setProperty('padding-bottom', '0', 'important'); });
    var cr = crumbs(doc, g), nav = document.createElement('nav'); nav.className = 'tw-crumb'; nav.setAttribute('aria-label', '현재 위치');
    nav.innerHTML = cr.map(function (x, i) { return i < cr.length - 1 ? '<a href="' + x[1] + '">' + esc(x[0]) + '</a><i>/</i>' : '<span aria-current="page">' + esc(x[0]) + '</span>'; }).join('');
    if (t) t.parentNode.insertBefore(nav, t);
    // 제목 바로 아래 '적용·최종 확인·작성' 문단, 그다음 답 문단 표시
    if (t && !isHub) { var m = t.nextElementSibling; if (m && m.tagName === 'P' && /최종 확인/.test(m.textContent)) { m.classList.add('tw-meta'); var a = m.nextElementSibling; if (a && a.tagName === 'P') a.classList.add('tw-ans'); } }

    // 좌측 메뉴
    side.appendChild(searchBox(false));
    var h = '<a href="' + W.home + '"' + (isHome ? ' class="on"' : '') + '>위키 홈</a>';
    var cur = g ? g.id : null;
    if (g) { h += '<h4>' + esc(g.name) + '</h4>'; if (g.hub !== W.home) h += '<a href="' + g.hub + '"' + (p === g.hub ? ' class="on"' : '') + '>전체 문서</a>'; var ls = ''; W.docs.forEach(function (d) { if (d.g !== cur) return; if (d.sub && d.sub !== ls) { ls = d.sub; h += '<h4>' + esc(g.name + ' · ' + d.sub) + '</h4>'; } h += '<a href="' + d.u + '"' + (d.u === p ? ' class="on" aria-current="page"' : '') + '>' + esc(d.nav || d.t) + '</a>'; }); }
    h += '<h4>' + (g ? '다른 문서' : '문서 묶음') + '</h4>';
    W.groups.forEach(function (x) { if (x.id !== cur && x.hub !== W.home) h += '<a href="' + x.hub + '">' + esc(x.name) + '</a>'; });
    side.insertAdjacentHTML('beforeend', h);

    // 목차
    var hs = Array.prototype.filter.call(root.querySelectorAll('h2'), function (x) { return !x.closest('.tessol-mixed,.tessol-faq') && !x.classList.contains('tw-h1'); });
    if (!isHub) {
      var th = '<b>이 문서에서</b>';
      hs.forEach(function (x, i) { if (!x.id) x.id = 's' + (i + 1); th += '<a class="tw-tl" href="#' + x.id + '">' + esc(x.textContent.trim()) + '</a>'; });
      th += '<div class="tw-help">해결되지 않으면<a href="/support/quote">기술 문의 남기기 →</a><a href="tel:+82317135988">031-713-5988</a></div>';
      toc.innerHTML = th;
      if ('IntersectionObserver' in window && hs.length) {
        var links = toc.querySelectorAll('a.tw-tl'), io = new IntersectionObserver(function (es) {
          es.forEach(function (e) { if (e.isIntersecting) { var i = hs.indexOf(e.target); links.forEach(function (l, j) { l.classList.toggle('on', j === i); }); } });
        }, { rootMargin: '-100px 0px -70% 0px' });
        hs.forEach(function (x) { io.observe(x); });
      }
    }
    // 모바일 고정 줄
    var mb = document.createElement('div'); mb.className = 'tw-mbar';
    mb.innerHTML = '<button type="button" data-k="m-side">☰ 문서 메뉴</button>' + (isHub ? '' : '<button type="button" data-k="m-toc">목차 ▾</button>');
    mb.addEventListener('click', function (e) { var k = e.target.getAttribute('data-k'); if (!k) return; var on = !lay.classList.contains(k); lay.classList.remove('m-side', 'm-toc'); if (on) lay.classList.add(k); });
    lay.insertBefore(mb, lay.firstChild);
    var gnb = document.querySelector('header'); if (gnb) document.documentElement.style.setProperty('--tw-top', Math.max(0, Math.round(gnb.getBoundingClientRect().height)) + 'px');
    toc.addEventListener('click', function (e) { if (e.target.closest('a.tw-tl')) lay.classList.remove('m-toc'); });

    // 위키 첫 화면·묶음 첫 화면: 본문 첫 문단 뒤 큰 검색창
    if (isHub && t) { var fp = t.parentNode.querySelector('.tw-h1 ~ p') || t; fp.parentNode.insertBefore(searchBox(true), fp.nextSibling); }

    // 구조화 데이터
    Array.prototype.forEach.call(document.querySelectorAll('script.tw-ld'), function (x) { x.remove(); });
    {
      var url = location.origin + p, ld = [];
      ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: cr.map(function (x, i) { return { '@type': 'ListItem', position: i + 1, name: x[0], item: location.origin + x[1] }; }) });
      if (doc) {
        var au = W.ppl[doc.a], rv = doc.r && W.ppl[doc.r];
        var art = { '@context': 'https://schema.org', '@type': 'TechArticle', headline: doc.t, url: url, mainEntityOfPage: url, inLanguage: 'ko-KR', description: (document.querySelector('meta[name=description]') || {}).content || doc.s || '',
          datePublished: doc.p || doc.d, dateModified: doc.d, publisher: { '@id': ORG }, author: au || { '@id': ORG }, isPartOf: { '@type': 'WebSite', name: '테솔 기술 위키', url: location.origin + W.home } };
        if (rv) art.reviewedBy = rv;
        if (doc.about) art.about = doc.about.map(function (x) { return { '@type': 'Product', name: x[0], url: location.origin + x[1] }; });
        if (doc.lvl) art.proficiencyLevel = doc.lvl;
        ld.push(art);
        if (doc.type === 'term') ld.push({ '@context': 'https://schema.org', '@type': 'DefinedTerm', name: doc.term || doc.t, description: doc.s, url: url, inDefinedTermSet: location.origin + (grp('glossary') || {}).hub });
      } else if (isHub) {
        var items = W.docs.filter(function (d) { return isHome || d.g === g.id; });
        ld.push({ '@context': 'https://schema.org', '@type': g && g.id === 'glossary' ? 'DefinedTermSet' : 'CollectionPage', name: t ? t.textContent.trim() : document.title, url: url, inLanguage: 'ko-KR', publisher: { '@id': ORG },
          hasPart: items.slice(0, 100).map(function (d) { return { '@type': d.type === 'term' ? 'DefinedTerm' : 'TechArticle', name: d.t, url: location.origin + d.u }; }) });
      }
      ld.forEach(function (o, i) { var sc = document.createElement('script'); sc.type = 'application/ld+json'; sc.className = 'tw-ld'; sc.textContent = JSON.stringify(o); document.head.appendChild(sc); });
    }
  }
  function go() { try { run(); } catch (e) { if (window.console) console.warn('tessol-wiki', e); } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  document.addEventListener('hah:content-swapped', function () { setTimeout(go, 60); });
})();
