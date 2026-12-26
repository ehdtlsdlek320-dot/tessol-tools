/* 브랜드 페이지 공식 소개 영역 (2026-12-26)
   - /brands/<key> : 위치 표시 아래·제품 목록 위에 제목·소개 → 사실 표 → 대표 제품군,
     제품 목록 아래에 공급 안내 → 적용 산업 → FAQ → 작성 표기를 그립니다.
     배너의 긴 소개 문단은 새 소개와 겹치므로 첫 줄만 남기고 숨깁니다(HTML에는 그대로 둠).
   - 내용은 brand/<key>.json (이 스크립트와 같은 커밋). 파일이 없는 브랜드는 아무것도 그리지 않습니다.
   - FAQPage·Brand 구조화 데이터(JSON-LD)를 함께 넣습니다. */
(function () {
  if (window.__TESSOL_BI) return; window.__TESSOL_BI = 1;
  var cs = document.currentScript, SRC = (cs && cs.src) || '';
  var BASE = SRC.replace(/tessol-brand(\.min)?\.js.*$/, 'brand/');
  var HOSTS = ['gcore', 'cdn', 'fastly'];
  var cache = {}, cur = null;

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  /* 제목에만 줄바꿈(\n)과 강조(*글자*)를 허용 */
  function rich(s) { return esc(s).replace(/\n/g, '<br>').replace(/\*([^*]+)\*/g, '<em>$1</em>'); }
  function key() { var m = /^\/brands\/([^\/?#]+)\/?$/.exec(location.pathname); return m ? m[1].toLowerCase() : null; }

  function load(k, cb) {
    if (cache[k] !== undefined) return cb(cache[k]);
    var J = window.__tbiJ; /* 로더가 먼저 받아 둔 데이터 */
    if (J && J.k === k && J.p) { window.__tbiJ = null; return J.p.then(function (d) { if (d) { cache[k] = d; cb(d); } else load(k, cb); }); }
    if (!BASE) return cb(null);
    var i = 0;
    (function go() {
      var u = BASE.replace(/\/\/[a-z]+\.jsdelivr\.net\//, '//' + HOSTS[i] + '.jsdelivr.net/') + k + '.json';
      fetch(u).then(function (r) { if (r.status === 404) return 0; if (!r.ok) throw 0; return r.json(); })
        .then(function (d) { cache[k] = d || null; cb(cache[k]); })
        .catch(function () { if (++i < HOSTS.length) go(); else cb(null); });
    })();
  }

  var CSS = '.tbi,.tbi *{box-sizing:border-box}.tbi{--c1:#154670;--c2:#0e2f4d;color:#0e1a24;font-size:17px;line-height:1.7;letter-spacing:-.01em;word-break:keep-all;overflow-wrap:break-word;padding:0 0 8px}'
    + '.tbi img{opacity:1!important;filter:none!important;max-width:100%}.tbi a{text-decoration:none}'
    + '.tbi h2,.tbi h3,.tbi h4,.tbi p{margin:0;padding:0}'
    + '.tbi-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:56px;align-items:stretch;padding:56px 0 52px}'
    + '.tbi-in.solo{grid-template-columns:minmax(0,1fr)}.tbi-in.solo .tbi-t{max-width:760px}'
    + '.tbi-lock{display:flex;align-items:center;gap:20px;margin-bottom:40px;flex-wrap:wrap}'
    + '.tbi-lock img.b{height:44px;width:auto;max-width:210px;object-fit:contain}.tbi-lock i{width:1px;height:38px;background:#b9c3cc}'
    + '.tbi-lock img.ts{height:22px;width:auto}.tbi-lock span{font-size:13px;font-weight:600;color:#44525f;line-height:1.35;max-width:7em}'
    + '.tbi-k{font-size:14px;font-weight:700;color:var(--c1);letter-spacing:.06em;margin-bottom:14px}'
    + '.tbi-in h2{font-size:31px;line-height:1.42;font-weight:800;letter-spacing:-.025em;margin-bottom:22px;color:#0e1a24;text-wrap:pretty}'
    + '.tbi-in h2 em{font-style:normal;color:var(--c1)}'
    + '.tbi-l{font-size:18px;color:#2c3844;margin-bottom:12px!important}'
    + '.tbi-bt{display:flex;gap:10px;margin-top:28px;flex-wrap:wrap}.tbi-pf{display:grid;grid-template-columns:200px minmax(0,1fr) auto;gap:36px;align-items:center;margin-top:52px;padding:30px 36px;background:#f3f5f7;border-left:4px solid var(--c1)}.tbi-pf .pk b{display:block;font-size:15px;font-weight:700;color:var(--c1);letter-spacing:0}.tbi-pf .pk span{display:block;margin-top:4px;font-size:13px;color:#5b6772;letter-spacing:.02em}.tbi-pf blockquote{margin:0;padding:0;border:0;background:none;quotes:none}.tbi-pf blockquote p{margin:0;font-size:22px;line-height:1.4;font-weight:600;color:#0e1a24;letter-spacing:-.01em;word-break:normal}.tbi-pf blockquote span{display:block;margin-top:8px;font-size:14px;color:#5b6772}.tbi-pf .tbi-b{white-space:nowrap;background:#fff}'
    + '.tbi a.tbi-b{display:inline-block;background:var(--c1);color:#fff!important;font-weight:700;font-size:16px;line-height:1.4;padding:12px 26px;border:2px solid var(--c1)}'
    + '.tbi a.tbi-b.o{background:#fff;color:var(--c1)!important}.tbi a.tbi-b:hover{opacity:.88}'
    + '.tbi-ph{min-height:420px;background:#eef2f5;overflow:hidden;position:relative}.tbi-ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}'
    + '.tbi-ph.ct{background:#fff;border:1px solid #dfe5ea}.tbi-ph.ct img{object-fit:contain;padding:28px}'
    + '.tbi-n{display:flex;border-top:2px solid #0e1a24;border-bottom:1px solid #c9d1d8}'
    + '.tbi-n>div{flex:1;padding:24px 26px 22px;border-left:1px solid #e3e8ec;min-width:0}.tbi-n>div:first-child{border-left:0;padding-left:0}'
    + '.tbi-n b{display:block;font-size:24px;font-weight:800;letter-spacing:-.02em;line-height:1.3;color:#0e1a24}.tbi-n b.x{font-size:34px;line-height:1.15}'
    + '.tbi-n span{font-size:14px;color:#5a6672}.tbi-n img{height:56px;width:auto;display:block;margin-bottom:2px}'
    + '.tbi-s{padding:72px 0 0}.tbi-s>h3{font-size:30px;font-weight:800;letter-spacing:-.02em;line-height:1.3;color:#0e1a24;margin-bottom:6px}'
    + '.tbi-sub{color:#5a6672;font-size:16px;margin-bottom:26px!important}'
    + '.tbi-f{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}.tbi-f.n4{grid-template-columns:repeat(4,minmax(0,1fr))}'
    + '.tbi-f a{display:block;color:inherit!important}'
    + '.tbi-f .im{aspect-ratio:4/3;background:#fff;border:1px solid #dfe5ea;display:flex;align-items:center;justify-content:center;overflow:hidden;padding:14px}'
    + '.tbi-f .im img{max-width:100%;max-height:100%;object-fit:contain}'
    + '.tbi-f b{display:block;font-size:20px;font-weight:700;margin:16px 0 4px;color:#0e1a24;line-height:1.4}.tbi-f p{font-size:15.5px;color:#2c3844;line-height:1.6}'
    + '.tbi-f u{display:inline-block;margin-top:10px;color:var(--c1);font-weight:700;font-size:15px;border-bottom:1px solid var(--c1);text-decoration:none}'
    + '.tbi-bd{display:grid;grid-template-columns:minmax(0,45fr) minmax(0,55fr);margin-top:8px}.tbi-bot{padding:40px 0 72px}.tbi-bd.solo{grid-template-columns:minmax(0,1fr)}'
    + '.tbi-bd .im{position:relative;min-height:360px;background:#f4f6f8;overflow:hidden}.tbi-bd .im img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}'
    + '.tbi-bd .im.ct{background:#fff;border:1px solid #dfe5ea;border-right:0}.tbi-bd .im.ct img{object-fit:contain;padding:28px}'
    + '.tbi-bd .tx{background:var(--c2);color:#fff;padding:52px 56px 48px}'
    + '.tbi-bd .tbi-k{color:#fff;opacity:.75}.tbi-bd h3{font-size:28px;font-weight:800;line-height:1.35;letter-spacing:-.02em;margin-bottom:20px;color:#fff}'
    + '.tbi-bd dl{margin:0;font-size:15.5px;line-height:1.6}.tbi-bd dl>div{display:flex;gap:16px;padding:10px 0;border-top:1px solid rgba(255,255,255,.28)}.tbi-bd dl>div:last-child{border-bottom:1px solid rgba(255,255,255,.28)}'
    + '.tbi-bd dt{flex:0 0 96px;font-weight:700;margin:0}.tbi-bd dd{margin:0;flex:1}'
    + '.tbi-i{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:16px}.tbi-i.n4{grid-template-columns:repeat(4,minmax(0,1fr))}.tbi-i.n3{grid-template-columns:repeat(3,minmax(0,1fr))}'
    + '.tbi-i .im{aspect-ratio:4/3;overflow:hidden;background:#eef2f5}.tbi-i img{width:100%;height:100%;object-fit:cover;display:block}.tbi-i b{display:block;margin-top:12px;font-size:16px;font-weight:700}'
    + '.tbi-tags{display:flex;flex-wrap:wrap;border-top:2px solid #0e1a24;border-bottom:1px solid #c9d1d8}.tbi-tags b{flex:1 1 20%;padding:18px 20px 18px 0;font-size:18px;font-weight:700;min-width:150px}'
    + '.tbi-q{border-top:2px solid #0e1a24}.tbi-q>div{display:grid;grid-template-columns:minmax(0,38fr) minmax(0,62fr);gap:40px;padding:24px 0;border-bottom:1px solid #d5dce2}'
    + '.tbi-q h4{font-size:19px;font-weight:700;line-height:1.5;color:#0e1a24}.tbi-q p{color:#2c3844;font-size:16.5px}'
    + '.tbi-by{margin-top:24px!important;font-size:13.5px;color:#6b7783}'
    + '.tbi-end{margin-top:64px;border-top:1px solid #c9d1d8}.tbi-hide{display:none!important}.tbi-hl,.tbi-hs,.tbi-hb{display:none}'
    + '@media (max-width:991px){.tbi-pf{grid-template-columns:minmax(0,1fr);gap:14px;margin-top:28px;padding:22px 20px}.tbi-pf blockquote p{font-size:19px}.tbi-pf .tbi-b{justify-self:start}.tbi-hx{position:relative;height:auto!important;min-height:0!important}.tbi-hx .brands-hero__content{position:relative;z-index:2;padding-top:34px!important;padding-bottom:30px!important}.tbi-hl{display:block;width:200px;height:64px;margin:0 auto 16px;background-color:#fff;background-size:1024px 200px;background-position:-12px -68px;background-repeat:no-repeat}.tbi-hs{display:table;margin:16px auto 0;padding-top:12px;border-top:1px solid rgba(255,255,255,.45);font-size:13.5px;font-weight:700;color:#fff;letter-spacing:.01em}.tbi-hb{display:block;position:absolute;inset:0;z-index:1;background-size:cover;background-position:center}.tbi-hb:after{content:\"\";position:absolute;inset:0;background:var(--c2);opacity:.72}.tbi{font-size:16px}.tbi-in{grid-template-columns:minmax(0,1fr);gap:0;padding:0 0 36px}.tbi-t{display:contents}.tbi-in .tbi-k{order:1;margin:0;padding:38px 0 0;font-size:13px;color:#fff;opacity:1;background:var(--c2);box-shadow:0 0 0 100vmax var(--c2);clip-path:inset(0 -100vmax)}.tbi-in h2{order:2;margin:0!important;padding:14px 0 40px;font-size:28px;line-height:1.38;color:#fff;background:var(--c2);box-shadow:0 0 0 100vmax var(--c2);clip-path:inset(-1px -100vmax 0)}.tbi-in h2 em{color:#fff;box-shadow:inset 0 -.36em 0 rgba(255,255,255,.24)}.tbi-in .tbi-l{order:4;font-size:16.5px}.tbi-in .tbi-ph+.x,.tbi-in .tbi-k~.tbi-l{margin-top:0}.tbi-in h2+.tbi-l{margin-top:30px!important}.tbi-in .tbi-bt{order:5;margin-top:22px}.tbi-in .tbi-b{flex:1 1 0;text-align:center;padding:14px 10px}'
    + '.tbi-ph{min-height:0;aspect-ratio:4/3;order:3;width:100vw;margin-left:calc(50% - 50vw)}.tbi-ph.ct{border:0;border-bottom:1px solid #dfe5ea;aspect-ratio:5/4}.tbi-ph.ct img{padding:26px 40px}.tbi-lock{margin-bottom:26px;gap:14px}.tbi-lock img.b{height:34px;max-width:150px}.tbi-lock img.ts{height:18px}.tbi-lock i{height:30px}'
    + '.tbi-n{flex-wrap:wrap}.tbi-n>div{flex:1 1 50%;padding:16px 14px 14px 0!important;border-left:0;border-top:1px solid #e3e8ec}.tbi-n>div:nth-child(-n+2){border-top:0}.tbi-n b{font-size:20px}.tbi-n b.x{font-size:32px}'
    + '.tbi-s{padding-top:48px}.tbi-s>h3{font-size:23px}.tbi-f,.tbi-f.n4,.tbi-f.n2{grid-template-columns:minmax(0,1fr);gap:0;border-top:1px solid #dfe5ea}.tbi-f a{display:grid;grid-template-columns:112px minmax(0,1fr);column-gap:16px;padding:16px 0;border-bottom:1px solid #dfe5ea;align-content:center}.tbi-f .im{grid-row:1/4;aspect-ratio:1;padding:8px}.tbi-f b{font-size:17px;margin:0 0 2px}.tbi-f p{font-size:14.5px}.tbi-f u{margin-top:4px;font-size:14px;justify-self:start}'
    + '.tbi-bd{grid-template-columns:minmax(0,1fr);margin-top:0}.tbi-bot{padding:24px 0 48px}.tbi-bd .im{min-height:0;aspect-ratio:16/10}.tbi-bd .im.ct{border-right:1px solid #dfe5ea;border-bottom:0}.tbi-bd .tx{padding:32px 22px}.tbi-bd h3{font-size:22px}'
    + '.tbi-i,.tbi-i.n4,.tbi-i.n3{grid-template-columns:repeat(2,minmax(0,1fr))}.tbi-q>div{grid-template-columns:minmax(0,1fr);gap:8px;padding:18px 0}.tbi-q h4{font-size:17px}.tbi-q p{font-size:15.5px}.tbi-end{margin-top:44px}}';

  function css() { if (document.getElementById('tbi-css')) return; var s = document.createElement('style'); s.id = 'tbi-css'; s.textContent = CSS; document.head.appendChild(s); }
  function U(p) { return /^(\/|https?:)/.test(p) ? p : BASE + p; }
  function img(o, cls) { return o && o.src ? '<img' + (cls ? ' class="' + cls + '"' : '') + ' src="' + esc(U(o.src)) + '" alt="' + esc(o.alt || '') + '" loading="lazy" decoding="async">' : ''; }

  function html(k, d) {
    var h = '<section class="tbi" data-key="' + esc(k) + '" style="--c1:' + esc(d.c1 || '#154670') + ';--c2:' + esc(d.c2 || '#0e2f4d') + '"><div class="container">';
    /* 1. 로고 병기 + 제목 + 소개 */
    h += '<div class="tbi-in' + (d.main ? '' : ' solo') + '"><div class="tbi-t">'
      + (d.kick ? '<div class="tbi-k">' + esc(d.kick) + '</div>' : '') + '<h2>' + rich(d.h2) + '</h2>';
    (d.lead || []).forEach(function (p) { h += '<p class="tbi-l">' + esc(p) + '</p>'; });
    h += '<div class="tbi-bt"><a class="tbi-b" href="/support/quote">견적 문의</a><a class="tbi-b o" href="#tbi-list" data-tbi-list>제품 전체 보기</a></div></div>';
    if (d.main) h += '<div class="tbi-ph' + (d.main.fit === 'contain' ? ' ct' : '') + '">' + img(d.main) + '</div>';
    h += '</div>';
    /* 1-2. 제조사 공식 확인(본사 사이트 문구와 링크) */
    if (d.proof && d.proof.q && /^https:\/\//.test(d.proof.url || '')) {
      h += '<div class="tbi-pf"><div class="pk"><b>' + esc(d.proof.k || '제조사 공식 확인') + '</b><span>' + esc(d.proof.src || '') + '</span></div>'
        + '<blockquote cite="' + esc(d.proof.url) + '"><p lang="en">\u201C' + esc(d.proof.q) + '\u201D</p>' + (d.proof.ko ? '<span>' + esc(d.proof.ko) + '</span>' : '') + '</blockquote>'
        + '<a class="tbi-b o" href="' + esc(d.proof.url) + '" target="_blank" rel="noopener">본사 페이지에서 확인 \u2197</a></div>';
    }
    /* 2. 사실 표 */
    if (d.facts && d.facts.length) {
      h += '<div class="tbi-n">';
      d.facts.forEach(function (f) { h += '<div>' + (f.img ? img({ src: f.img, alt: f.alt }) : '<b' + (f.big ? ' class="x"' : '') + '>' + esc(f.v) + '</b>') + '<span>' + esc(f.l) + '</span></div>'; });
      h += '</div>';
    }
    /* 3. 대표 제품군 */
    if (d.fam && d.fam.length) {
      h += '<div class="tbi-s"><h3>' + esc(d.famh || '주요 제품군') + '</h3><p class="tbi-sub">' + esc(d.fams || '') + '</p><div class="tbi-f n' + d.fam.length + '">';
      d.fam.forEach(function (f) { h += '<a href="' + esc(f.href) + '"><div class="im">' + img({ src: f.img, alt: f.alt || f.name }) + '</div><b>' + esc(f.name) + '</b>' + (f.desc ? '<p>' + esc(f.desc) + '</p>' : '') + '<u>제품 보기 →</u></a>'; });
      h += '</div></div>';
    }
    h += '<div class="tbi-end" id="tbi-list"></div></div></section>';
    /* 아래쪽(제품 목록 뒤) */
    var t = '<section class="tbi tbi-bot" data-key="' + esc(k) + '" style="--c1:' + esc(d.c1 || '#154670') + ';--c2:' + esc(d.c2 || '#0e2f4d') + '"><div class="container">', h0 = h; h = '';
    /* 4. 공급 안내 */
    if (d.band && d.band.length) {
      h += '<div class="tbi-bd' + (d.bandimg ? '' : ' solo') + '">' + (d.bandimg ? '<div class="im' + (d.bandimg.fit === 'contain' ? ' ct' : '') + '">' + img(d.bandimg) + '</div>' : '')
        + '<div class="tx">' + (d.bandk ? '<div class="tbi-k">' + esc(d.bandk) + '</div>' : '') + '<h3>' + rich(d.bandh) + '</h3><dl>';
      d.band.forEach(function (r) { h += '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; });
      h += '</dl></div></div>';
    }
    /* 5. 적용 산업 */
    if (d.ind && d.ind.length) {
      var pic = d.ind.every(function (x) { return x.src; });
      h += '<div class="tbi-s"><h3>' + esc(d.indh || '적용 산업') + '</h3><p class="tbi-sub">' + esc(d.inds || '') + '</p>';
      if (pic) { h += '<div class="tbi-i n' + d.ind.length + '">'; d.ind.forEach(function (x) { h += '<div><div class="im">' + img({ src: x.src, alt: x.alt || (x.name + ' 현장') }) + '</div><b>' + esc(x.name) + '</b></div>'; }); h += '</div>'; }
      else { h += '<div class="tbi-tags">'; d.ind.forEach(function (x) { h += '<b>' + esc(x.name) + '</b>'; }); h += '</div>'; }
      h += '</div>';
    }
    /* 6. FAQ */
    if (d.faq && d.faq.length) {
      h += '<div class="tbi-s"><h3>자주 묻는 질문</h3><p class="tbi-sub"></p><div class="tbi-q">';
      d.faq.forEach(function (q) { h += '<div><h4>' + esc(q[0]) + '</h4><p>' + esc(q[1]) + '</p></div>'; });
      h += '</div>' + (d.by ? '<p class="tbi-by">' + esc(d.by) + '</p>' : '') + '</div>';
    }
    return [h0, h ? t + h + '</div></section>' : ''];
  }

  function ld(k, d) {
    var old = document.getElementById('tbi-ld'); if (old) old.parentNode.removeChild(old);
    var url = location.origin + '/brands/' + k, g = [{ '@type': 'Brand', '@id': url + '#brand', name: d.name, url: url, description: (d.lead || []).join(' ') }];
    if (d.faq && d.faq.length) g.push({ '@type': 'FAQPage', '@id': url + '#faq', mainEntity: d.faq.map(function (q) { return { '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } }; }) });
    var s = document.createElement('script'); s.type = 'application/ld+json'; s.id = 'tbi-ld'; s.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': g }); document.head.appendChild(s);
  }

  function place(box) {
    var hero = document.querySelector('section.brands-hero'); if (!hero) return false;
    var bc = document.querySelector('nav.brands-breadcrumb'), after = (bc && bc.parentNode === hero.parentNode) ? bc : hero;
    after.parentNode.insertBefore(box, after.nextSibling);
    return true;
  }
  function slim(d) { /* 배너 소개 문단: 첫 줄만 남김 */
    var e = document.querySelector('.brands-hero__subtitle--desc'); if (!e || e.querySelector('.tbi-hide')) return;
    var p = e.innerHTML.split(/<br\s*\/?>/i); if (p.length < 2) return;
    e.innerHTML = (d && d.sub ? esc(d.sub) : p[0]) + '<span class="tbi-hide">' + p.slice(1).join('<br>') + '</span>';
  }
  function hero(d) { /* 모바일 배너: 로고 판(배너 그림 왼쪽 면에서 잘라 씀)·공급 자격·배경 사진 */
    var h = document.querySelector('section.brands-hero'); if (!h || h.querySelector('.tbi-hl')) return;
    var im = h.querySelector('.brands-hero__bg img'), t = h.querySelector('.brands-hero__title'), c = h.querySelector('.brands-hero__content'); if (!im || !t || !c) return;
    var l = document.createElement('span'); l.className = 'tbi-hl'; l.setAttribute('role', 'img'); l.setAttribute('aria-label', (d.name || '') + ' 로고');
    l.style.backgroundImage = 'url("' + im.getAttribute('src') + '")'; t.parentNode.insertBefore(l, t);
    if (d.status) { var s = document.createElement('div'); s.className = 'tbi-hs'; s.textContent = d.status + ' · (주)테솔'; c.appendChild(s); }
    if (d.hero) { var b = document.createElement('div'); b.className = 'tbi-hb'; b.setAttribute('aria-hidden', 'true'); b.style.backgroundImage = 'url("' + U(d.hero) + '")'; b.style.setProperty('--c2', d.c2 || '#0e2f4d'); c.parentNode.insertBefore(b, c); }
    h.classList.add('tbi-hx');
  }
  function order() { /* MadgeTech 소프트웨어 3칸은 소개 영역 아래로 */
    var me = document.querySelector('section.tbi'), sw = document.querySelector('.tmsw-br');
    if (me && sw && sw.parentNode === me.parentNode && (sw.compareDocumentPosition(me) & 4)) me.parentNode.insertBefore(sw, me.nextSibling);
  }

  function run() {
    var k = key(), had = document.querySelector('section.tbi');
    if (had && had.getAttribute('data-key') !== k) { [].forEach.call(document.querySelectorAll('section.tbi'), function (x) { x.parentNode.removeChild(x); }); had = null; var o = document.getElementById('tbi-ld'); if (o) o.parentNode.removeChild(o); }
    if (!k) return;
    if (had) return order();
    if (cur === k) return; cur = k;
    load(k, function (d) {
      cur = null;
      if (!d || key() !== k || document.querySelector('section.tbi')) return show();
      css();
      var hh = html(k, d), w = document.createElement('div'); w.innerHTML = hh[0]; var box = w.firstChild;
      if (!place(box)) return show();
      var board = document.querySelector('section.prd-board');
      if (hh[1] && board) { w.innerHTML = hh[1]; board.parentNode.insertBefore(w.firstChild, board.nextSibling); }
      else if (hh[1]) { w.innerHTML = hh[1]; box.parentNode.insertBefore(w.firstChild, box.nextSibling); }
      slim(d); hero(d);
      var b = box.querySelector('[data-tbi-list]');
      if (b) b.addEventListener('click', function (e) { e.preventDefault(); var t = document.querySelector('.prd-sidebar, .prd-grid') || document.getElementById('tbi-list'); if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.pageYOffset - 110, behavior: 'smooth' }); });
      ld(k, d); order(); show();
    });
  }
  function show() { if (window.__tbiShow) window.__tbiShow(); }
  function safe() { try { run(); } catch (e) { show(); } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', safe); else safe();
  window.addEventListener('load', safe); setTimeout(safe, 1500);
  document.addEventListener('hah:content-swapped', function () { setTimeout(safe, 80); });
  window.addEventListener('popstate', function () { setTimeout(safe, 200); });
})();
