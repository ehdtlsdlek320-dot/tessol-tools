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

  var CSS = '.tbi,.tbi *{box-sizing:border-box}.tbi{--c1:#154670;color:#10202d;font-size:17px;line-height:1.7;letter-spacing:-.01em;word-break:keep-all;overflow-wrap:break-word}'
    + '.tbi img{opacity:1!important;filter:none!important;max-width:100%}.tbi a{text-decoration:none}'
    + '.tbi h2,.tbi h3,.tbi h4,.tbi p{margin:0;padding:0}.tbi table{border-collapse:collapse;width:100%;margin:0}'
    /* 로고 병기 */
    + '.tbi-lk{display:flex;align-items:center;gap:22px;padding:34px 0 30px;border-bottom:1px solid #d3dae0}'
    + '.tbi-lk img.b{height:38px;width:auto;max-width:220px;object-fit:contain}.tbi-lk i{width:1px;height:34px;background:#aeb9c3}'
    + '.tbi-lk img.ts{height:20px;width:auto}.tbi-lk span{margin-left:auto;font-size:15px;font-weight:700;color:#10202d;letter-spacing:0}'
    /* 소개 */
    + '.tbi-in{display:grid;grid-template-columns:minmax(0,46fr) minmax(0,54fr);gap:64px;align-items:center;padding:52px 0 56px}'
    + '.tbi-in.solo{grid-template-columns:minmax(0,1fr)}.tbi-in.solo .tbi-t{max-width:780px}'
    + '.tbi-in h2{font-size:32px;line-height:1.36;font-weight:800;letter-spacing:-.03em;margin-bottom:22px;color:#10202d}'
    + '.tbi-l{font-size:17.5px;color:#2c3a47;margin-bottom:12px!important}'
    + '.tbi-bt{display:flex;gap:10px;margin-top:30px;flex-wrap:wrap}'
    + '.tbi a.tbi-b{display:inline-block;background:#10202d;color:#fff!important;font-weight:700;font-size:16px;line-height:1.4;padding:13px 30px;border:1px solid #10202d}'
    + '.tbi a.tbi-b.o{background:#fff;color:#10202d!important}.tbi a.tbi-b:hover{opacity:.86}'
    + '.tbi-ph{aspect-ratio:3/2;background:#eef2f5;overflow:hidden;position:relative}.tbi-ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}'
    + '.tbi-ph.ct{background:#fff;border:1px solid #dfe5ea}.tbi-ph.ct img{object-fit:contain;padding:28px}'
    /* 개요 표: 가로줄만, 머리칸 옅은 회청색 */
    + '.tbi-tb{border-top:2px solid #10202d}.tbi-tb th,.tbi-tb td{border-bottom:1px solid #d3dae0;padding:15px 20px;text-align:left;vertical-align:top;font-size:16px;line-height:1.6}'
    + '.tbi-tb th{width:150px;background:#eef2f6;font-weight:700;color:#10202d;white-space:nowrap}.tbi-tb td{color:#2c3a47}.tbi-tb.w2 td{width:calc(50% - 150px)}'
    + '.tbi-tb a{color:#10202d!important;font-weight:600;border-bottom:1px solid #10202d}'
    + '.tbi-s{padding:68px 0 0}.tbi-s>h3{font-size:26px;font-weight:800;letter-spacing:-.025em;line-height:1.3;color:#10202d;margin-bottom:22px}'
    + '.tbi-f{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px}.tbi-f.n4{grid-template-columns:repeat(4,minmax(0,1fr))}.tbi-f.n2{grid-template-columns:repeat(2,minmax(0,1fr))}'
    + '.tbi-f a{display:block;color:inherit!important}'
    + '.tbi-f .im{aspect-ratio:4/3;background:#f4f6f8;display:flex;align-items:center;justify-content:center;overflow:hidden;padding:22px}'
    + '.tbi-f .im img{max-width:100%;max-height:100%;object-fit:contain;mix-blend-mode:multiply}'
    + '.tbi-f b{display:flex;justify-content:space-between;align-items:baseline;gap:12px;font-size:19px;font-weight:700;margin:16px 0 4px;color:#10202d;line-height:1.4;padding-bottom:10px;border-bottom:1px solid #10202d}.tbi-f b:after{content:"\\2192";font-weight:400}'
    + '.tbi-f p{font-size:15.5px;color:#4a5763;line-height:1.6;margin-top:10px}'
    /* 확장 구성: 수치 띠 · 대표 제품 · 시스템 구성 · 적용 표 · 제조사 */
    + '.tbi-st{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:2px solid #10202d;border-bottom:1px solid #d3dae0}.tbi-st>div{padding:30px 28px 28px;border-left:1px solid #d3dae0}.tbi-st>div:first-child{border-left:0;padding-left:0}'
    + '.tbi-st b{display:block;font-size:46px;line-height:1.1;font-weight:800;letter-spacing:-.04em;color:#10202d}.tbi-st b small{font-size:22px;font-weight:700;letter-spacing:-.02em;margin-left:3px}.tbi-st span{display:block;margin-top:10px;font-size:15.5px;color:#4a5763;line-height:1.5}'
    + '.tbi-src{margin-top:12px!important;font-size:13px;color:#6b7783}'
    + '.tbi-ft{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);margin-top:28px;background:#f4f6f8}.tbi-ft+.tbi-ft{margin-top:20px}'
    + '.tbi-ft .v{position:relative;min-height:440px;display:flex;align-items:center;justify-content:center;padding:44px;overflow:hidden}.tbi-ft .v img{max-width:100%;max-height:350px;object-fit:contain;mix-blend-mode:multiply}'
    + '.tbi-ft .v.cv{padding:0;background:#fff}.tbi-ft .v.cv img{position:absolute;inset:0;width:100%;height:100%;max-height:none;object-fit:cover}.tbi-ft .v.tri{gap:10px;padding:44px 34px}.tbi-ft .v.tri img{flex:1 1 0;min-width:0;max-height:230px}'
    + '.tbi-ft .x{padding:52px 56px;display:flex;flex-direction:column;justify-content:center}.tbi-ft.r .v{order:2}'
    + '.tbi-ft .e{font-size:13px;font-weight:700;letter-spacing:.14em;color:var(--c1);margin-bottom:14px}'
    + '.tbi-ft h4{font-size:29px;line-height:1.34;font-weight:800;letter-spacing:-.03em;color:#10202d;margin-bottom:16px}.tbi-ft .x>p{font-size:16.5px;color:#2c3a47;margin-bottom:22px}'
    + '.tbi-ft dl{margin:0;border-top:1px solid #10202d}.tbi-ft dl div{display:grid;grid-template-columns:104px minmax(0,1fr);gap:14px;padding:11px 0;border-bottom:1px solid #d3dae0;font-size:15.5px;line-height:1.55}.tbi-ft dt{font-weight:700;color:#10202d}.tbi-ft dd{margin:0;color:#2c3a47}'
    + '.tbi-ft .ln{display:flex;flex-wrap:wrap;gap:8px 22px;margin-top:24px}.tbi-ft .ln a{font-size:15.5px;font-weight:700;color:#10202d!important;border-bottom:1px solid #10202d;padding-bottom:2px}.tbi-ft .ln a:after{content:" \\2192";font-weight:400}'
    + '.tbi-ft.dk{background:#0d1b2a}.tbi-ft.dk h4,.tbi-ft.dk dt{color:#fff}.tbi-ft.dk .x>p,.tbi-ft.dk dd{color:#c5d0da}.tbi-ft.dk .e{color:#8fb4d9}.tbi-ft.dk dl{border-top-color:#fff}.tbi-ft.dk dl div{border-bottom-color:#2b3b4d}.tbi-ft.dk .ln a{color:#fff!important;border-bottom-color:#fff}'
    + '.tbi-sy{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:2px solid #10202d}.tbi-sy>div{padding:26px 26px 30px;border-left:1px solid #d3dae0;border-bottom:1px solid #d3dae0}.tbi-sy>div:first-child{border-left:0;padding-left:0}'
    + '.tbi-ft .v.wb{background:#fff}.tbi-ft.dk .v:not(.wb) img,.tbi-ft .v.cv img{mix-blend-mode:normal}.tbi-ft .v.tl{padding:36px}.tbi-ft .v.tl img{max-height:540px}@media (max-width:991px){.tbi-ft .v.tl{height:380px;padding:24px}.tbi-ft .v.tl img{max-height:332px}}.tbi-sy.n3{grid-template-columns:repeat(3,minmax(0,1fr))}@media (max-width:991px){.tbi-sy.n3{grid-template-columns:minmax(0,1fr)}}.tbi-sy .im img[src$=".jpg"]{mix-blend-mode:multiply}'
    + '.tbi-sy i{display:block;font-style:normal;font-size:14px;font-weight:700;letter-spacing:.12em;color:var(--c1)}.tbi-sy .im{height:150px;display:flex;align-items:center;justify-content:center;margin:14px 0 18px}.tbi-sy .im img{max-height:150px;max-width:78%;object-fit:contain}'
    + '.tbi-sy b{display:block;font-size:19px;font-weight:700;color:#10202d;line-height:1.4}.tbi-sy p{font-size:15px;color:#4a5763;line-height:1.6;margin-top:8px}'
    + '.tbi-tb.tbi-ap thead th{width:auto;font-size:15px;white-space:normal}.tbi-tb.tbi-ap tbody th{background:none;width:20%;font-size:17px;white-space:normal}.tbi-tb.tbi-ap td{width:40%}'
    + '.tbi-mk{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:20px;margin-bottom:34px}.tbi-mk .im{position:relative;aspect-ratio:3/2;overflow:hidden;background:#eef2f5}.tbi-mk .im+.im{aspect-ratio:auto}.tbi-ms{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:32px;align-items:start}.tbi-ms.h2{grid-template-columns:minmax(0,5fr) minmax(0,4fr)}.tbi-ms .tbi-mt{margin-top:0}.tbi-pr{display:flex;gap:16px;align-items:flex-start;margin:0 0 22px}.tbi-ms .tbi-pr{margin:0}.tbi-pr .fg{min-width:0}.tbi-pr .im{position:relative;overflow:hidden;background:#eef2f5}.tbi-pr img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.tbi-cp{margin:8px 0 0!important;font-size:13px;line-height:1.5;color:#6b7783}@media (max-width:991px){.tbi-pw{order:-1}.tbi-ms,.tbi-ms.h2{grid-template-columns:minmax(0,1fr);gap:18px}.tbi-pr{flex-wrap:wrap;gap:12px}.tbi-pr .fg{flex-basis:0!important}.tbi-pr .fg:first-child:nth-last-child(3){flex:0 0 100%!important}}.tbi-mk .im:only-child{grid-column:1/-1;aspect-ratio:2/1}.tbi-mk .im:only-child img{object-position:50% 25%}.tbi-mk img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}'
    + '.tbi-tp{position:relative;aspect-ratio:3/1;overflow:hidden;background:#eef2f5;margin-top:44px}.tbi-tp img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}@media (max-width:991px){.tbi-tp{margin-top:0;width:100vw;margin-left:calc(50% - 50vw);aspect-ratio:5/2}.tbi.tp .tbi-ph{order:0;width:auto;margin-left:0}}.tbi-cg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;margin-bottom:34px}.tbi-cg a{display:block;color:inherit!important}.tbi-cg .im{aspect-ratio:1;border:1px solid #d3dae0;background:#fff;display:flex;align-items:center;justify-content:center;padding:26px}.tbi-cg .im img{max-width:100%;max-height:100%;object-fit:contain}.tbi-cg b{display:block;margin-top:14px;font-size:19px;font-weight:700;color:#10202d}.tbi-cg p{font-size:15.5px;color:#4a5763;line-height:1.55;margin-top:4px}.tbi-tb.tbi-ct thead th{width:auto;white-space:normal;font-size:15px}.tbi-tb.tbi-ct tbody th{background:none;width:17%;white-space:nowrap}.tbi-tb.tbi-ct td{width:auto}@media (max-width:991px){.tbi-cg{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.tbi-cg .im{padding:14px}.tbi-cg b{font-size:17px}.tbi-cg p{font-size:14.5px}.tbi-tb.tbi-ct,.tbi-tb.tbi-ct tbody{display:block}.tbi-tb.tbi-ct thead{display:none}.tbi-tb.tbi-ct tr{display:block;padding:14px 0;border-bottom:1px solid #d3dae0}.tbi-tb.tbi-ct th,.tbi-tb.tbi-ct td{display:block;width:auto;border:0;padding:2px 0}.tbi-tb.tbi-ct tbody th{font-size:17px}.tbi-tb.tbi-ct td:before{content:attr(data-l);display:inline-block;min-width:76px;font-size:13px;font-weight:700;color:#6b7783}}.tbi-mk.w1{grid-template-columns:minmax(0,1fr)}.tbi-mk.w1 .im{aspect-ratio:3/1}.tbi-mt{max-width:860px;font-size:17px;color:#2c3a47;margin-bottom:28px!important}'
    + '.tbi-bot{padding:8px 0 76px}'
    + '.tbi-i{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:16px}.tbi-i.n4{grid-template-columns:repeat(4,minmax(0,1fr))}.tbi-i.n3{grid-template-columns:repeat(3,minmax(0,1fr))}'
    + '.tbi-i .im{aspect-ratio:4/3;overflow:hidden;background:#eef2f5}.tbi-i img{width:100%;height:100%;object-fit:cover;display:block}.tbi-i b{display:block;margin-top:12px;font-size:16px;font-weight:700}'
    + '.tbi-tags{display:flex;flex-wrap:wrap;border-top:2px solid #10202d;border-bottom:1px solid #d3dae0}.tbi-tags b{flex:1 1 20%;padding:16px 20px 16px 0;font-size:17px;font-weight:700;min-width:150px}'
    + '.tbi-q{border-top:2px solid #10202d}.tbi-q>div{display:grid;grid-template-columns:minmax(0,38fr) minmax(0,62fr);gap:40px;padding:22px 0;border-bottom:1px solid #d3dae0}'
    + '.tbi-q h4{font-size:18px;font-weight:700;line-height:1.5;color:#10202d}.tbi-q p{color:#2c3a47;font-size:16.5px}'
    + '.tbi-by{margin-top:22px!important;font-size:13.5px;color:#6b7783}'
    + '.tbi-end{margin-top:68px;border-top:1px solid #d3dae0}.tbi-hide{display:none!important}'
    /* 제품군 목록 화면(?cat=) */
    + '.tbi-c{display:flex;align-items:baseline;gap:18px;flex-wrap:wrap;padding:40px 0 26px;border-bottom:2px solid #10202d;margin-bottom:8px}.tbi-c h2{font-size:30px;font-weight:800;letter-spacing:-.03em;line-height:1.3}.tbi-c span{font-size:15px;color:#4a5763}.tbi-c a{margin-left:auto;font-size:15px;font-weight:700;color:#10202d!important;border-bottom:1px solid #10202d}'
    + '@media (max-width:991px){.tbi{font-size:16px}.tbi-lk{gap:14px;padding:22px 0 20px;flex-wrap:wrap}.tbi-lk img.b{height:28px;max-width:150px}.tbi-lk img.ts{height:15px}.tbi-lk i{height:24px}.tbi-lk span{margin-left:0;flex:1 0 100%;font-size:13.5px}'
    + '.tbi-in{grid-template-columns:minmax(0,1fr);gap:26px;padding:30px 0 36px}.tbi-in h2{font-size:25px;margin-bottom:16px}.tbi-l{font-size:16px}.tbi-bt{margin-top:22px}.tbi-in .tbi-b{flex:1 1 0;text-align:center;padding:13px 10px}'
    + '.tbi-ph{order:-1;width:100vw;margin-left:calc(50% - 50vw)}.tbi-ph.ct{border:0;border-bottom:1px solid #dfe5ea}'
    + '.tbi-tb,.tbi-tb tbody,.tbi-tb tr{display:block}.tbi-tb tr{display:grid;grid-template-columns:104px minmax(0,1fr)}.tbi-tb th,.tbi-tb td,.tbi-tb.w2 td{width:auto;padding:12px 12px;font-size:15px}.tbi-tb th{white-space:normal}'
    + '.tbi-s{padding-top:46px}.tbi-s>h3{font-size:21px;margin-bottom:16px}.tbi-f,.tbi-f.n4,.tbi-f.n2{grid-template-columns:minmax(0,1fr);gap:0;border-top:1px solid #d3dae0}.tbi-f a{display:grid;grid-template-columns:104px minmax(0,1fr);column-gap:16px;padding:14px 0;border-bottom:1px solid #d3dae0;align-content:center}.tbi-f .im{grid-row:1/3;aspect-ratio:1;padding:10px}.tbi-f b{font-size:17px;margin:0;padding:0;border:0;align-self:end}.tbi-f p{font-size:14.5px;margin-top:2px}'
    + '.tbi-bot{padding:0 0 48px}.tbi-i,.tbi-i.n4,.tbi-i.n3{grid-template-columns:repeat(2,minmax(0,1fr))}.tbi-q>div{grid-template-columns:minmax(0,1fr);gap:8px;padding:18px 0}.tbi-q h4{font-size:17px}.tbi-q p{font-size:15.5px}.tbi-end{margin-top:44px}'
    + '.tbi-st{grid-template-columns:repeat(2,minmax(0,1fr));border-bottom:0}.tbi-st>div,.tbi-st>div:first-child{padding:20px 12px 18px 0;border-left:0;border-bottom:1px solid #d3dae0}.tbi-st b{font-size:32px}.tbi-st b small{font-size:17px}.tbi-st span{font-size:14px;margin-top:6px}.tbi-ft{grid-template-columns:minmax(0,1fr);margin-left:calc(50% - 50vw);width:100vw;margin-top:20px}.tbi-ft .v{min-height:0;height:260px;padding:28px}.tbi-ft .v img{max-height:204px}.tbi-ft .v.tri{padding:28px 16px 32px}.tbi-ft .v.tri img{max-height:150px}.tbi-ft.r .v{order:0}.tbi-ft .x{padding:28px 20px 34px}.tbi-ft h4{font-size:23px;margin-bottom:12px}.tbi-ft .x>p{font-size:15.5px;margin-bottom:18px}.tbi-ft dl div{grid-template-columns:86px minmax(0,1fr);font-size:14.5px}.tbi-ft .ln{margin-top:20px}.tbi-sy{grid-template-columns:minmax(0,1fr)}.tbi-sy>div,.tbi-sy>div:first-child{display:grid;grid-template-columns:96px minmax(0,1fr);column-gap:16px;padding:16px 0;border-left:0}.tbi-sy .im{grid-row:1/4;height:96px;margin:0}.tbi-sy .im img{max-height:86px;max-width:100%}.tbi-sy i{font-size:12.5px;align-self:end}.tbi-sy b{font-size:17px}.tbi-sy p{font-size:14.5px;margin-top:2px}.tbi-tb.tbi-ap,.tbi-tb.tbi-ap tbody{display:block}.tbi-tb.tbi-ap thead{display:none}.tbi-tb.tbi-ap tr{display:block;padding:14px 0;border-bottom:1px solid #d3dae0}.tbi-tb.tbi-ap th,.tbi-tb.tbi-ap td{display:block;width:auto;border:0;padding:2px 0}.tbi-tb.tbi-ap td:before{content:attr(data-l);display:block;font-size:13px;font-weight:700;color:#6b7783;margin-top:8px}.tbi-mk{grid-template-columns:minmax(0,1fr);gap:10px;margin-bottom:22px}.tbi-mk .im+.im{aspect-ratio:3/2}.tbi-mt{font-size:16px}.tbi-c{padding:26px 0 18px;gap:6px 12px}.tbi-c h2{font-size:23px;flex:1 0 100%}.tbi-c a{margin-left:auto}}';

  function css() { if (document.getElementById('tbi-css')) return; var s = document.createElement('style'); s.id = 'tbi-css'; s.textContent = CSS; document.head.appendChild(s); }
  function U(p) { return /^(\/|https?:)/.test(p) ? p : BASE + p; }
  function img(o, cls) { return o && o.src ? '<img' + (cls ? ' class="' + cls + '"' : '') + ' src="' + esc(U(o.src)) + '" alt="' + esc(o.alt || '') + '" loading="lazy" decoding="async">' : ''; }
  function cat() { var m = /[?&]cat=([^&#]+)/.exec(location.search); return m ? decodeURIComponent(m[1]) : ''; }
  function rows(a, two) { /* 개요 표. two=PC에서 두 쌍씩 */
    var h = '<table class="tbi-tb' + (two ? ' w2' : '') + '"><tbody>', i, r;
    function cell(r) { var v = esc(r[1]); if (r[2] && /^https:\/\//.test(r[2])) v = '<a href="' + esc(r[2]) + '" target="_blank" rel="noopener">' + v + ' \u2197</a>'; return '<th scope="row">' + esc(r[0]) + '</th><td' + (r.w ? ' colspan="3"' : '') + '>' + v + '</td>'; }
    for (i = 0; i < a.length; i++) { r = a[i]; if (two && a[i + 1] && !r[3] && !a[i + 1][3]) { h += '<tr>' + cell(r) + cell(a[i + 1]) + '</tr>'; i++; } else { r = r.slice(); if (two) r.w = 1; h += '<tr>' + cell(r) + '</tr>'; } }
    return h + '</tbody></table>';
  }

  /* 확장 구성(선택 칸): stats 수치 띠, feat 대표 제품, sys 시스템 구성, app 적용 표, maker 제조사 */
  function stats(d) {
    if (!d.stats || !d.stats.length || d.cat) return '';
    var h = '<div class="tbi-st">';
    d.stats.forEach(function (x) { h += '<div><b>' + esc(x[0]) + (x[2] ? '<small>' + esc(x[2]) + '</small>' : '') + '</b><span>' + esc(x[1]) + '</span></div>'; });
    return h + '</div>' + (d.statsrc ? '<p class="tbi-src">' + esc(d.statsrc) + '</p>' : '');
  }
  function feat(d) {
    if (!d.feat || !d.feat.length) return '';
    if (d.cat) return featCat(d);
    var h = '<div class="tbi-s"><h3>' + esc(d.feath || (d.name + ' 대표 제품')) + '</h3>';
    d.feat.forEach(function (f, i) {
      var ims = f.imgs || (f.img ? [{ src: f.img, alt: f.alt }] : []);
      h += '<div class="tbi-ft' + (i % 2 ? ' r' : '') + (f.dark ? ' dk' : '') + '"><div class="v' + (f.wb ? ' wb' : '') + (f.tall ? ' tl' : '') + (f.cover ? ' cv' : ims.length > 1 ? ' tri' : '') + '">';
      ims.forEach(function (m) { h += img(m); });
      h += '</div><div class="x">' + (f.tag ? '<span class="e">' + esc(f.tag) + '</span>' : '') + '<h4>' + rich(f.title) + '</h4><p>' + esc(f.text) + '</p>';
      if (f.spec && f.spec.length) { h += '<dl>'; f.spec.forEach(function (r) { h += '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }); h += '</dl>'; }
      if (f.links && f.links.length) { h += '<div class="ln">'; f.links.forEach(function (l) { h += '<a href="' + esc(l[1]) + '">' + esc(l[0]) + '</a>'; }); h += '</div>'; }
      h += '</div></div>';
    });
    return h + '</div>';
  }
  function featCat(d) { /* 카탈로그형: 사진 칸 + 비교표 */
    var h = '<div class="tbi-s"><h3>' + esc(d.feath || (d.name + ' 대표 제품')) + '</h3><div class="tbi-cg">';
    d.feat.forEach(function (f) { var m = f.imgs ? f.imgs[0] : { src: f.img, alt: f.alt }; h += '<a href="' + esc(f.links[0][1]) + '"><div class="im">' + img(m) + '</div><b>' + esc(f.name) + '</b><p>' + esc(f.use) + '</p></a>'; });
    h += '</div><table class="tbi-tb tbi-ct"><thead><tr>'; (d.cath || []).forEach(function (x) { h += '<th scope="col">' + esc(x) + '</th>'; });
    h += '</tr></thead><tbody>';
    d.feat.forEach(function (f) { h += '<tr><th scope="row"><a href="' + esc(f.links[0][1]) + '">' + esc(f.name) + '</a></th>'; f.row.forEach(function (c, i) { h += '<td data-l="' + esc(d.cath[i + 1]) + '">' + esc(c) + '</td>'; }); h += '</tr>'; });
    return h + '</tbody></table></div>';
  }
  function sys(d) {
    if (!d.sys || !d.sys.length) return '';
    if (d.cat) return '<div class="tbi-s"><h3>' + esc(d.sysh || '시스템 구성') + '</h3>' + rows(d.sys.map(function (x) { return [x.name, x.desc]; })) + '</div>';
    var h = '<div class="tbi-s"><h3>' + esc(d.sysh || '시스템 구성') + '</h3><div class="tbi-sy n' + d.sys.length + '">';
    d.sys.forEach(function (x, i) { h += '<div><i>' + (i < 9 ? '0' : '') + (i + 1) + ' ' + esc(x.step) + '</i><div class="im">' + img({ src: x.img, alt: x.alt }) + '</div><b>' + esc(x.name) + '</b><p>' + esc(x.desc) + '</p></div>'; });
    return h + '</div></div>';
  }
  function app(d) {
    if (!d.app || !d.app.length) return '';
    var H = d.apph || ['분야', '감시 대상', '주요 구성'], h = '<div class="tbi-s"><h3>' + esc(d.indh || '주요 적용 분야') + '</h3><table class="tbi-tb tbi-ap"><thead><tr><th scope="col">' + esc(H[0]) + '</th><th scope="col">' + esc(H[1]) + '</th><th scope="col">' + esc(H[2]) + '</th></tr></thead><tbody>';
    d.app.forEach(function (r) { h += '<tr><th scope="row">' + esc(r[0]) + '</th><td data-l="' + esc(H[1]) + '">' + esc(r[1]) + '</td><td data-l="' + esc(H[2]) + '">' + esc(r[2]) + '</td></tr>'; });
    return h + '</tbody></table></div>';
  }
  function maker(d) {
    var m = d.maker; if (!m) return '';
    var h = '<div class="tbi-s"><h3>' + esc(m.h || ('제조사 ' + d.name)) + '</h3>';
    if (m.side && m.imgs && m.imgs.length) {
      var n = m.imgs.length, ph = '<div class="tbi-pr">', ov = d.ov && d.ov.length;
      m.imgs.forEach(function (x) { var a = String(x.ar || '3/2').split('/'), r = Math.round(a[0] / (a[1] || 1) * 1000) / 1000 || 1.5; ph += '<div class="fg" style="flex:' + r + ' 1 0"><div class="im" style="aspect-ratio:' + esc(x.ar || '3/2') + '">' + img(x) + '</div>' + (x.cap ? '<p class="tbi-cp">' + esc(x.cap) + '</p>' : '') + '</div>'; });
      ph += '</div>';
      var tx = m.text ? '<p class="tbi-mt">' + esc([].concat(m.text).join(' ')) + '</p>' : '', inl = n === 1 && ov && d.ov.length < 8; /* 표가 짧으면 글도 왼쪽 칸에 */
      if (!inl) h += tx;
      if (n > 2 || !ov) h += ph + (ov ? rows(d.ov, 1) : '');
      else h += '<div class="tbi-ms' + (n > 1 ? ' h2' : '') + '"><div>' + (inl ? tx : '') + rows(d.ov, 1) + '</div>' + ph + '</div>';
      return h + (m.src ? '<p class="tbi-src">' + esc(m.src) + '</p>' : '') + '</div>';
    } else {
    if (m.imgs && m.imgs.length) { h += '<div class="tbi-mk' + (m.wide ? ' w1' : '') + '">'; m.imgs.forEach(function (x) { h += '<div class="im"' + (x.ar ? ' style="aspect-ratio:' + esc(x.ar) + '"' : '') + '>' + img(x) + '</div>'; }); h += '</div>'; }
    if (m.text) h += '<p class="tbi-mt">' + esc([].concat(m.text).join(' ')) + '</p>';
    }
    if (d.ov && d.ov.length) h += rows(d.ov, 1);
    return h + (m.src ? '<p class="tbi-src">' + esc(m.src) + '</p>' : '') + '</div>';
  }

  function html(k, d) {
    var st = ' data-key="' + esc(k) + '" style="--c1:' + esc(d.c1 || '#154670') + '"', c = cat();
    if (c) { /* 제품군 목록 화면: 소개 대신 제품군 이름만 */
      var chip = document.querySelector('.prd-sidebar a.is-active span'), nm = chip ? chip.textContent.replace(/\s*\((\d+)\)\s*$/, '') : '', n = chip && /\((\d+)\)/.exec(chip.textContent);
      return ['<section class="tbi"' + st + ' data-cat="' + esc(c) + '"><div class="container"><div class="tbi-c"><h2>' + esc(d.name) + ' ' + esc(nm) + '</h2>' + (n ? '<span>' + n[1] + '개 제품</span>' : '') + '<a href="/brands/' + esc(k) + '">' + esc(d.name) + ' 전체 보기</a></div></div></section>', ''];
    }
    var h = '<section class="tbi' + (d.top ? ' tp' : '') + '"' + st + '><div class="container">';
    /* 0. 맨 위 가로 사진(선택) */
    if (d.top) h += '<div class="tbi-tp">' + img(d.top) + '</div>' + (d.top.cap ? '<p class="tbi-cp">' + esc(d.top.cap) + '</p>' : '');
    /* 1. 로고 병기 */
    if (d.logo) h += '<div class="tbi-lk">' + img({ src: d.logo, alt: d.name + ' 로고' }, 'b') + '<i></i><img class="ts" src="/assets/images/logo-tessol-blue.svg" alt="TESSOL 로고"><span>' + esc(d.status || '') + '</span></div>';
    /* 2. 제목 + 소개 + 사진 */
    h += '<div class="tbi-in' + (d.main ? '' : ' solo') + '"><div class="tbi-t"><h2>' + rich(d.h2) + '</h2>';
    (d.lead || []).forEach(function (p) { h += '<p class="tbi-l">' + esc(p) + '</p>'; });
    h += '<div class="tbi-bt"><a class="tbi-b" href="/support/quote">견적 문의</a><a class="tbi-b o" href="#tbi-list" data-tbi-list>전체 제품 보기</a></div></div>';
    if (d.main) h += (d.main.cap ? '<div class="tbi-pw">' : '') + '<div class="tbi-ph' + (d.main.fit === 'contain' ? ' ct' : '') + '">' + img(d.main) + '</div>' + (d.main.cap ? '<p class="tbi-cp">' + esc(d.main.cap) + '</p></div>' : '');
    h += '</div>';
    /* 3. 개요 표 */
    h += stats(d);
    if (d.ov && d.ov.length && !d.maker) h += rows(d.ov, 1);
    h += feat(d) + sys(d);
    /* 4. 제품군 */
    if (d.fam && d.fam.length) {
      h += '<div class="tbi-s"><h3>' + esc(d.famh || (d.name + ' 제품군')) + '</h3><div class="tbi-f n' + (d.fam.length > 4 ? 4 : d.fam.length) + '">';
      d.fam.forEach(function (f) { h += '<a href="' + esc(f.href) + '"><div class="im">' + img({ src: f.img, alt: f.alt || f.name }) + '</div><b>' + esc(f.name) + '</b>' + (f.desc ? '<p>' + esc(f.desc) + '</p>' : '') + '</a>'; });
      h += '</div></div>';
    }
    h += maker(d);
    h += '<div class="tbi-end" id="tbi-list"></div></div></section>';
    /* 아래쪽(제품 목록 뒤) */
    var t = '<section class="tbi tbi-bot"' + st + '><div class="container">', h0 = h; h = '';
    h += app(d);
    if (d.sup && d.sup.length) h += '<div class="tbi-s"><h3>' + esc(d.suph || '공급 및 기술 지원') + '</h3>' + rows(d.sup) + '</div>';
    if (d.ind && d.ind.length && !d.app) {
      var pic = d.ind.every(function (x) { return x.src; });
      h += '<div class="tbi-s"><h3>' + esc(d.indh || '주요 적용 분야') + '</h3>';
      if (pic) { h += '<div class="tbi-i n' + d.ind.length + '">'; d.ind.forEach(function (x) { h += '<div><div class="im">' + img({ src: x.src, alt: x.alt || (x.name + ' 현장') }) + '</div><b>' + esc(x.name) + '</b></div>'; }); h += '</div>'; }
      else { h += '<div class="tbi-tags">'; d.ind.forEach(function (x) { h += '<b>' + esc(x.name) + '</b>'; }); h += '</div>'; }
      h += '</div>';
    }
    if (d.faq && d.faq.length) {
      h += '<div class="tbi-s"><h3>자주 묻는 질문</h3><div class="tbi-q">';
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
  function order() { /* MadgeTech 소프트웨어 3칸은 소개 영역 아래로 */
    var me = document.querySelector('section.tbi'), sw = document.querySelector('.tmsw-br');
    if (me && sw && sw.parentNode === me.parentNode && (sw.compareDocumentPosition(me) & 4)) me.parentNode.insertBefore(sw, me.nextSibling);
  }

  function run() {
    var k = key(), had = document.querySelector('section.tbi');
    if (had && (had.getAttribute('data-key') !== k || (had.getAttribute('data-cat') || '') !== cat())) { [].forEach.call(document.querySelectorAll('section.tbi'), function (x) { x.parentNode.removeChild(x); }); had = null; var o = document.getElementById('tbi-ld'); if (o) o.parentNode.removeChild(o); }
    if (!k) return;
    if (had) return order();
    var ck = k + '?' + cat(); if (cur === ck) return; cur = ck;
    load(k, function (d) {
      cur = null;
      if (!d || key() !== k || (k + '?' + cat()) !== ck || document.querySelector('section.tbi')) return show();
      css();
      var hh = html(k, d), w = document.createElement('div'); w.innerHTML = hh[0]; var box = w.firstChild;
      if (!place(box)) return show();
      var board = document.querySelector('section.prd-board');
      if (hh[1] && board) { w.innerHTML = hh[1]; board.parentNode.insertBefore(w.firstChild, board.nextSibling); }
      else if (hh[1]) { w.innerHTML = hh[1]; box.parentNode.insertBefore(w.firstChild, box.nextSibling); }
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
