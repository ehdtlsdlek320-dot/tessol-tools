/* 연결 글 요약 조회 보호(2026-12-21): 방문자의 실제 입력(마우스·터치·키)이 있은 뒤에만 조회하고, 결과는 이 브라우저에 7일 보관. 입력이 없는 자동 수집기는 추가 조회를 만들지 않음 */
!function(){if(window.__tlcH)return;var q=[],ok=0,ev=["pointerdown","pointermove","mousemove","touchstart","keydown","wheel"];function go(e){if(e&&e.isTrusted===false)return;ok=1;ev.forEach(function(n){removeEventListener(n,go,true)});var a=q;q=[];a.forEach(function(f){try{f()}catch(e){}})}ev.forEach(function(n){addEventListener(n,go,{capture:true,passive:true})});window.__tlcH=function(f){ok?f():q.push(f)};window.__tlcG=function(k){try{var v=JSON.parse(localStorage.getItem(k));if(v&&v.t&&Date.now()-v.t<6048e5)return v.c}catch(e){}return null};window.__tlcS=function(k,c){try{localStorage.setItem(k,JSON.stringify({t:Date.now(),c:c}))}catch(e){}}}();
/* 제스뮤 요청(v8) 반영 전 원복 스위치: 1이면 제스뮤 몫 임시 보정(B20·B21·B25·B26·B28·B29·B30·B33·B35)을 끔. 0으로 바꾸면 다시 켜짐 */window.__TESSOL_ZR=1;
/* (주)테솔 실무 계산 도구 v1.3 — 2026-11-22
   페이지 본문의 문단 [[TESSOL-TOOL:이름]] 자리에 계산기를 그립니다.
   이름: dewpoint, mapping, mkt, tur, mapcheck, regcheck */
(function () {
  'use strict';
  if (window.__TESSOL_TOOLS) return; window.__TESSOL_TOOLS = 'v1.4';

  var P = function (u) { return u; };
  var REC = {
    dewpoint: [
      ['JRI Nano SPY TH High Accuracy 고정밀 온습도 로거', '/products/logger/wireless-data-logger/jri-nano-spy-th-high-precision', '창고·클린룸 상시 감시'],
      ['JRI Precision TH 온습도 트랜스미터', '/products/logger/sensor-probe/jri-precision-th-transmitter', '설비 연동(아날로그 출력)'],
      ['Baluntech BL783 노점계', '/products/calibration/standard-dew-point-meter/baluntech-bl783', '현장 노점 직접 측정'],
      ['Dickson 스마트-센서™(온/습도)', '/products/logger/sensor-probe/dickson-cobalt-x-universal-humidity-co2-sensors-2', 'Cobalt X 무선 감시'],
      ['GEO Calibration 1850-2 정밀 노점계', '/products/calibration/humidity-generator/geo-chilled-mirror-1850-2', '교정실 기준기']
    ],
    mapping: [
      ['JRI Mapping Kit 15점 Nova SPY Digital', '/products/logger/temperature-profiling-system/jri-mapping-kit-nova-spy', '챔버·냉장고 15점 매핑'],
      ['JRI Nova SPY Digital 무선 로거', '/products/logger/wireless-data-logger/jri-nova-spy-digital', '창고 격자 배치'],
      ['JRI Nova SPY T Ambient 주변 온도 로거', '/products/logger/wireless-data-logger/jri-nova-spy-t-ambient', '상온 창고'],
      ['Dickson Cobalt X™ 모니터링 데이터로거', '/products/logger/temperature-logger/dickson-cobalt-x', '매핑 후 상시 감시'],
      ['MadgeTech ULT90 초저온 냉동고 밸리데이션 시스템', '/products/logger/temperature-logger/madgetech-ult90', '-80 °C 냉동고']
    ],
    mkt: [
      ['JRI Nova SPY Digital 무선 로거', '/products/logger/wireless-data-logger/jri-nova-spy-digital', '보관 구역 연속 기록'],
      ['JRI Nano SPY TH 소형 무선 온습도 로거', '/products/logger/wireless-data-logger/jri-nano-spy-th', '약국·보관실'],
      ['Dickson Cobalt X™ 모니터링 데이터로거', '/products/logger/temperature-logger/dickson-cobalt-x', '클라우드 기록·경보']
    ],
    tur: [
      ['Fluke Calibration 1523/1524 온도미터', '/products/calibration/portable-temperature-calibrator/fluke-1524', '온도 기준기'],
      ['Fluke Calibration 9142/9143/9144 현장용 드라이웰', '/products/calibration/dry-block/fluke-9142-9143-9144-2', '현장 온도 교정'],
      ['Fluke Calibration 1586A Super-DAQ', '/products/logger/data-acquisition/fluke-calibration-1586a', '다채널 온도 교정'],
      ['Fluke Calibration 5128A 습도 발생기', '/products/calibration/humidity-calibrator-field/fluke-5128a', '습도 교정']
    ],
    regcheck: [
      ['JRI Nova SPY Digital 무선 로거', '/products/logger/wireless-data-logger/jri-nova-spy-digital', '자동 온도 기록·경보'],
      ['JRI Nova SPY T Ambient 주변 온도 로거', '/products/logger/wireless-data-logger/jri-nova-spy-t-ambient', '보관실·창고'],
      ['Dickson Cobalt X™ 모니터링 데이터로거', '/products/logger/temperature-logger/dickson-cobalt-x', '냉장·냉동 설비 감시'],
      ['Fluke Calibration 1523/1524 온도미터', '/products/calibration/portable-temperature-calibrator/fluke-1524', '온도계 자체 교정']
    ],
    mapcheck: [
      ['JRI Mapping Kit 15점 Nova SPY Digital', '/products/logger/temperature-profiling-system/jri-mapping-kit-nova-spy', '매핑 키트'],
      ['JRI Nova SPY Digital 무선 로거', '/products/logger/wireless-data-logger/jri-nova-spy-digital', '창고 격자 배치'],
      ['Dickson Cobalt X™ 모니터링 데이터로거', '/products/logger/temperature-logger/dickson-cobalt-x', '매핑 후 상시 감시']
    ]
  };

  var CSS = '.tt{--tt-ink:#0a0a0a;--tt-sub:#5b5b5f;--tt-line:#d1d1d1;--tt-soft:#f5f5f5;--tt-acc:#154670;--tt-dark:#154670;font-family:inherit;color:var(--tt-ink);border:1px solid var(--tt-line);background:#fff;margin:24px 0 !important;max-width:100%;font-size:15px;line-height:1.5}'
    + '.tt *{box-sizing:border-box}.tt .tt-hd{background:var(--tt-dark);color:#fff;padding:13px 20px;font-size:16px;font-weight:700;display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 12px}.tt .tt-hd small{font-weight:400;color:#c8d3de;font-size:12.5px}'
    + '.tt .tt-bd{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.tt .tt-in{padding:20px}.tt .tt-out{padding:20px 22px;background:var(--tt-soft);border-left:1px solid var(--tt-line)}'
    + '@media(max-width:760px){.tt .tt-bd{grid-template-columns:1fr}.tt .tt-out{border-left:0;border-top:1px solid var(--tt-line)}.tt .tt-in,.tt .tt-out{padding:16px}.tt .tt-hd{padding:12px 16px}}'
    + '.tt label{display:block;font-size:13.5px;font-weight:700;margin:0 0 6px}.tt .tt-f{margin-bottom:14px}.tt .tt-f:last-child{margin-bottom:0}.tt .tt-row{display:flex;gap:8px;align-items:center}'
    + '.tt input[type=number],.tt select,.tt textarea{width:100%;font:inherit;font-size:16px;height:42px;padding:0 10px;border:1px solid var(--tt-line);background:#fff;color:var(--tt-ink);border-radius:0;font-variant-numeric:tabular-nums}.tt textarea{height:auto;min-height:150px;padding:8px 10px;font-family:Consolas,monospace;font-size:13px}'
    + '.tt input:focus,.tt select:focus,.tt textarea:focus{outline:2px solid var(--tt-dark);outline-offset:-2px}.tt .tt-u{font-size:13.5px;color:var(--tt-sub);white-space:nowrap;min-width:36px}'
    + '.tt .tt-seg{display:flex;border:1px solid var(--tt-line)}.tt .tt-seg button{flex:1;font:inherit;font-size:14px;padding:9px 8px;border:0;border-radius:0;background:#fff;cursor:pointer;color:var(--tt-sub)}.tt .tt-seg button+button{border-left:1px solid var(--tt-line)}.tt .tt-seg button[aria-pressed=true]{background:var(--tt-dark);color:#fff;font-weight:700}'
    + '.tt .tt-big{font-size:40px;font-weight:700;line-height:1.15;letter-spacing:-.02em;font-variant-numeric:tabular-nums}.tt .tt-big small{font-size:17px;font-weight:400;margin-left:6px;color:var(--tt-sub)}.tt .tt-lab{font-size:13px;color:var(--tt-sub);margin-bottom:4px}'
    + '.tt .tt-kv{display:grid;grid-template-columns:1fr auto;font-size:14px;margin-top:14px;border-top:1px solid var(--tt-line)}.tt .tt-kv>*{padding:7px 0;border-bottom:1px solid #e4e4e4}.tt .tt-kv span{color:var(--tt-sub)}.tt .tt-kv b{font-variant-numeric:tabular-nums;text-align:right;padding-left:12px}'
    + '.tt p.tt-note,.tt .tt-note{font-size:13px !important;color:var(--tt-sub) !important;line-height:1.65 !important;margin:12px 0 0 !important;font-weight:400 !important;letter-spacing:0 !important}'
    + '.tt .tt-flag{display:inline-block;font-size:13px;font-weight:700;padding:3px 8px;margin-top:10px;border:1px solid currentColor}.tt .tt-ok{color:#1d7a46 !important}.tt .tt-warn{color:#9a5b00 !important}.tt .tt-bad{color:#b3261e !important}'
    + '.tt .tt-rec{border-top:1px solid var(--tt-line);padding:14px 20px 16px}.tt .tt-rec h4{font-size:13.5px !important;margin:0 0 8px !important;font-weight:700}.tt .tt-rec ul{list-style:none !important;margin:0 !important;padding:0 !important;display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px 20px}'
    + '.tt .tt-rec li{list-style:none !important;margin:0 !important;padding:0 !important;font-size:14px !important;line-height:1.45 !important}.tt .tt-rec li::before,.tt .tt-rec li::marker{content:none !important;display:none !important}'
    + '.tt .tt-rec a{color:var(--tt-ink) !important;text-decoration:underline !important;text-underline-offset:3px;padding:0 !important;margin:0 !important}.tt .tt-rec a:hover{color:var(--tt-dark) !important}.tt .tt-rec span{color:var(--tt-sub);font-size:12.5px;display:block}@media(max-width:760px){.tt .tt-rec{padding:14px 16px}}'
    + '.tt table{width:100%;border-collapse:collapse;font-size:13px;margin-top:12px}.tt th,.tt td{border-bottom:1px solid var(--tt-line);padding:6px 4px;text-align:left}.tt td.n{text-align:right;font-variant-numeric:tabular-nums}'
    + '.tt .tt-ck li{list-style:none !important;margin:0 0 8px !important;padding:0 !important;font-size:14px !important;line-height:1.5 !important}.tt .tt-ck li::before,.tt .tt-ck li::marker{content:none !important;display:none !important}.tt .tt-ck ul{padding:0 !important;margin:0 0 14px !important}.tt .tt-ck h5{font-size:13.5px;margin:14px 0 8px;font-weight:700}'
    + '.tt .tt-ck label{font-weight:400;display:flex;gap:8px;margin:0;cursor:pointer}.tt .tt-ck input{margin-top:4px;flex:none}.tt input[type=checkbox]{accent-color:var(--tt-dark)}'
    + '.tt .tt-bar{height:6px;background:#e3e3e3;margin-top:10px}.tt .tt-bar i{display:block;height:100%;background:var(--tt-dark)}.tt .tt-btn{font:inherit;font-size:13.5px;padding:8px 14px;border:1px solid var(--tt-ink);border-radius:0;color:var(--tt-ink);background:#fff;cursor:pointer;margin:10px 8px 0 0}.tt .tt-btn:hover{background:var(--tt-ink);color:#fff}';

  /* /tools/ 페이지 배치: 배너 히어로 대신 사이트 기본 하위 페이지 머리(경로 + 제목), 도구 이동 메뉴, 모음 페이지 목록 */
  var LAY = ''
    + 'html.tt-page .page-builder-view{padding-top:0 !important}.tt-head{padding-top:140px}.tt-bc{display:flex;flex-wrap:wrap;align-items:center;gap:4px;list-style:none;margin:0;padding:14px 0}.tt-bc li{display:flex;align-items:center;margin:0;padding:0;font-size:16px;line-height:24px;color:#394147}.tt-bc li::before{content:none}'
    + '.tt-bc a,.tt-bc span{color:#394147;text-decoration:none;padding:6px 0}.tt-bc a:hover{text-decoration:underline}.tt-bc__home{display:flex;align-items:center;gap:2px}.tt-bc__home img,.tt-bc__sep img{display:block;width:12px;height:12px}.tt-bc__home span{padding:0}.tt-bc__sep{width:16px;justify-content:center}'
    + '.tt-title{margin:0 0 14px;padding:0;font-size:43px;font-weight:700;line-height:1.3;color:#131313}.tt-sub{margin:0;font-size:17px;line-height:1.7;color:#394147}'
    + '@media(max-width:1024px){.tt-head{padding-top:16px}.tt-title{font-size:28px;margin-bottom:10px}.tt-sub{font-size:15px}.tt-bc li{font-size:14px}}'
    + 'html.tt-page .tt-nohero>.tessol-section:first-child{margin-top:0 !important}'
    + 'html.tt-page .tt-nohero>.tessol-section:first-child>.container>p:first-of-type{font-size:17px !important;line-height:1.75 !important;font-weight:400 !important;margin:0 !important}'
    + 'html.tt-page .editorjs-content .ej-heading--e2{margin-top:88px !important}html.tt-page .editorjs-content .tt+.ej-heading--e2{margin-top:72px !important}'
    + '.tt-nav{display:flex;gap:0 28px;margin:36px 0 0 !important;padding:0;border-bottom:1px solid #d1d1d1;overflow-x:auto;scrollbar-width:none}.tt-nav::-webkit-scrollbar{display:none}'
    + '.tt-nav a{display:block;padding:12px 0 11px;font-size:15px;color:#5b5b5f !important;text-decoration:none !important;white-space:nowrap;border-bottom:2px solid transparent;margin-bottom:-1px}.tt-nav a:hover{color:#0a0a0a !important}.tt-nav a[aria-current=page]{color:#154670 !important;font-weight:700;border-bottom-color:#154670}'
    + '.tt-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 40px;margin:28px 0 0 !important;border-top:1px solid #0a0a0a}'
    + '.tt-item{padding:22px 0 24px;border-bottom:1px solid #d1d1d1}'
    + 'html.tt-page .editorjs-content .tt-item h2.ej-heading{font-size:20px !important;line-height:1.4 !important;margin:0 0 6px !important;padding:0 !important;font-weight:700 !important}'
    + 'html.tt-page .editorjs-content .tt-item p{font-size:15px !important;line-height:1.7 !important;color:#5b5b5f !important;margin:0 !important}'
    + 'html.tt-page .editorjs-content .tt-item p a{display:inline-block;margin-top:8px;font-size:14.5px;color:#154670 !important;text-decoration:underline !important;text-underline-offset:3px}'
    + '@media(max-width:760px){html.tt-page .tt-nohero>.tessol-section:first-child>.container>p:first-of-type{font-size:15.5px !important;line-height:1.7 !important}'
    + '.tt-nav{gap:0 20px;margin:24px 0 0 !important}.tt-nav a{font-size:14px;padding:11px 0 10px}.tt-list{grid-template-columns:1fr;margin-top:18px !important}.tt-item{padding:16px 0 18px}'
    + 'html.tt-page .editorjs-content .tt-item h2.ej-heading{font-size:17px !important}html.tt-page .editorjs-content .tt-item p{font-size:14px !important}html.tt-page .editorjs-content .ej-heading--e2{margin-top:56px !important}}';
  var LIST = [['calculators', '전체'], ['dew-point-calculator', '노점·상대습도'], ['temperature-mapping-sensor-calculator', '매핑 센서 개수'], ['mkt-calculator', 'MKT'], ['tur-calculator', 'TUR'], ['temperature-mapping-checklist', '매핑 준비 점검표'], ['temperature-regulation-checklist', '규정별 점검표']];
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function layout() {
    if (!/^\/tools\//.test(location.pathname) || document.documentElement.classList.contains('tt-page')) return;
    var hub = /\/tools\/calculators\/?$/.test(location.pathname), here = location.pathname.replace(/\/$/, '').split('/').pop();
    var hero = document.querySelector('.editorjs-content--sections > .tessol-section:first-child .tessol-hero');
    if (!hero) return;
    document.documentElement.classList.add('tt-page');
    if (!document.getElementById('tt-lay')) { var s = document.createElement('style'); s.id = 'tt-lay'; s.textContent = LAY; document.head.appendChild(s); }
    var ht = hero.querySelector('.tessol-hero__title'), hs = hero.querySelector('.tessol-hero__sub');
    var title = (ht ? ht.textContent : document.title).replace(/[⁠⁣]/g, '').trim(), sub = hs ? hs.textContent.replace(/[⁠⁣]/g, '').trim() : '';
    var sep = '<li class="tt-bc__sep" aria-hidden="true"><img src="/assets/images/icons/breadcrumb-chevron.svg" alt="" width="12" height="12"></li>';
    var head = el('<div class="tt-head"><div class="container"><nav aria-label="현재 위치"><ol class="tt-bc">'
      + '<li><a class="tt-bc__home" href="/"><img src="/assets/images/icons/breadcrumb-home.svg" alt="" width="12" height="12" aria-hidden="true"><span>홈</span></a></li>' + sep
      + (hub ? '<li><span aria-current="page">실무 계산 도구</span></li>'
        : '<li><a href="/tools/calculators">실무 계산 도구</a></li>' + sep + '<li><span aria-current="page">' + esc(title) + '</span></li>')
      + '</ol></nav><h1 class="tt-title">' + esc(title) + '</h1>' + (sub ? '<p class="tt-sub">' + esc(sub) + '</p>' : '')
      + '<nav class="tt-nav" aria-label="실무 계산 도구">' + LIST.map(function (x) { return '<a href="/tools/' + x[0] + '"' + (x[0] === here ? ' aria-current="page"' : '') + '>' + x[1] + '</a>'; }).join('') + '</nav></div></div>');
    var heroSec = hero.closest('.tessol-section'), root = heroSec.parentNode;
    var pb = root.closest('.page-builder-view') || root.parentNode; pb.insertBefore(head, pb.firstChild);
    root.removeChild(heroSec); root.classList.add('tt-nohero');
    if (hub) {
      var hs2 = Array.prototype.filter.call(document.querySelectorAll('.editorjs-content h2.ej-heading'), function (h) {
        var p = h.nextElementSibling; return p && p.tagName === 'P' && p.querySelector('a[href^="/tools/"]');
      });
      if (!hs2.length) return;
      var grid = el('<div class="tt-list"></div>'); hs2[0].parentNode.insertBefore(grid, hs2[0]);
      hs2.forEach(function (h) { var p = h.nextElementSibling, c = el('<div class="tt-item"></div>'); c.appendChild(h); c.appendChild(p); grid.appendChild(c); });
    }
  }
  function el(h) { var d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; }
  function f(x, d) { return isFinite(x) ? x.toLocaleString('ko-KR', { minimumFractionDigits: d, maximumFractionDigits: d }) : '–'; }
  function num(v) { var x = parseFloat(String(v).replace(',', '.')); return isFinite(x) ? x : NaN; }
  function q(root, s) { return root.querySelector(s); }
  function recHtml(name) {
    var r = REC[name] || []; if (!r.length) return '';
    return '<div class="tt-rec"><h4>이 계산과 함께 쓰는 장비</h4><ul>' + r.map(function (x) {
      return '<li><a href="' + P(x[1]) + '">' + x[0] + '</a><span>' + x[2] + '</span></li>';
    }).join('') + '</ul></div>';
  }
  function shell(title, sub, inHtml, name) {
    return el('<section class="tt" data-tool="' + name + '"><div class="tt-hd">' + title + '<small>' + sub + '</small></div>'
      + '<div class="tt-bd"><div class="tt-in">' + inHtml + '</div><div class="tt-out" aria-live="polite"></div></div>' + recHtml(name) + '</section>');
  }
  function seg(root, sel, cb) {
    var bs = root.querySelectorAll(sel + ' button');
    Array.prototype.forEach.call(bs, function (b) {
      b.addEventListener('click', function () {
        Array.prototype.forEach.call(bs, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        cb(b.getAttribute('data-v'));
      });
    });
  }

  /* ---------- 1. 노점 ---------- */
  // Magnus 식, Alduchov & Eskridge(1996) 계수. 물: a=17.625, b=243.04 °C / 얼음: a=22.587, b=273.86 °C
  var AW = 17.625, BW = 243.04, AI = 22.587, BI = 273.86;
  function es(t) { return 6.1094 * Math.exp(AW * t / (BW + t)); } // 상대습도는 물 기준(WMO 관례)
  function dewFrom(t, rh) { var g = Math.log(rh / 100) + AW * t / (BW + t); return BW * g / (AW - g); }
  function frostFrom(t, rh) { var e = rh / 100 * 6.1094 * Math.exp(AW * t / (BW + t)); var g = Math.log(e / 6.1121); return BI * g / (AI - g); }
  function rhFrom(t, td) { return 100 * Math.exp(AW * td / (BW + td) - AW * t / (BW + t)); }
  function dewpoint(host) {
    var w = shell('노점·상대습도 계산기', 'Magnus 식 · Alduchov & Eskridge(1996) 계수', ''
      + '<div class="tt-f"><div class="tt-seg" role="group" aria-label="계산 방향"><button type="button" data-v="dp" aria-pressed="true">온도·습도 → 노점</button><button type="button" data-v="rh">온도·노점 → 습도</button></div></div>'
      + '<div class="tt-f"><label for="tt-dt">공기 온도</label><div class="tt-row"><input id="tt-dt" type="number" step="0.1" value="25"><span class="tt-u">°C</span></div></div>'
      + '<div class="tt-f" data-m="dp"><label for="tt-drh">상대습도</label><div class="tt-row"><input id="tt-drh" type="number" step="0.1" min="0.1" max="100" value="60"><span class="tt-u">%RH</span></div></div>'
      + '<div class="tt-f" data-m="rh" hidden><label for="tt-dtd">노점 온도</label><div class="tt-row"><input id="tt-dtd" type="number" step="0.1" value="16.7"><span class="tt-u">°C</span></div></div>'
      + '<div class="tt-f"><label for="tt-dsf">표면 온도 (선택, 결로 확인용)</label><div class="tt-row"><input id="tt-dsf" type="number" step="0.1" placeholder="예: 냉장 배관 8"><span class="tt-u">°C</span></div></div>', 'dewpoint');
    host.replaceWith(w);
    var mode = 'dp', out = q(w, '.tt-out');
    function run() {
      var t = num(q(w, '#tt-dt').value), rh, td, sf = num(q(w, '#tt-dsf').value), h = '';
      if (mode === 'dp') { rh = num(q(w, '#tt-drh').value); td = dewFrom(t, rh); }
      else { td = num(q(w, '#tt-dtd').value); rh = rhFrom(t, td); }
      if (!isFinite(t) || !isFinite(rh) || !isFinite(td) || rh <= 0) { out.innerHTML = '<p class="tt-note">값을 입력하십시오.</p>'; return; }
      if (mode === 'rh' && td > t) { out.innerHTML = '<p class="tt-note tt-bad">노점은 공기 온도보다 높을 수 없습니다.</p>'; return; }
      var ah = 216.7 * (rh / 100 * es(t)) / (273.15 + t);
      var e = rh / 100 * es(t), mr = 621.97 * e / (1013.25 - e);
      if (mode === 'dp') h += '<div class="tt-lab">노점 온도</div><div class="tt-big">' + f(td, 1) + '<small>°C</small></div>';
      else h += '<div class="tt-lab">상대습도</div><div class="tt-big">' + f(rh, 1) + '<small>%RH</small></div>';
      h += '<div class="tt-kv">';
      if (mode === 'rh') h += '<span>노점 온도</span><b>' + f(td, 1) + ' °C</b>';
      if (td < 0) h += '<span>서리점(얼음 기준)</span><b>' + f(frostFrom(t, rh), 1) + ' °C</b>';
      h += '<span>절대습도</span><b>' + f(ah, 2) + ' g/m³</b><span>혼합비(1 atm)</span><b>' + f(mr, 2) + ' g/kg</b><span>공기 온도 − 노점</span><b>' + f(t - td, 1) + ' °C</b></div>';
      if (isFinite(sf)) {
        var m = sf - td;
        h += m <= 0 ? '<span class="tt-flag tt-bad">결로 발생 조건 (표면이 노점보다 ' + f(-m, 1) + ' °C 낮음)</span>'
          : m < 3 ? '<span class="tt-flag tt-warn">결로 주의 (여유 ' + f(m, 1) + ' °C)</span>'
          : '<span class="tt-flag tt-ok">결로 여유 ' + f(m, 1) + ' °C</span>';
      }
      if (t < -40 || t > 50) h += '<p class="tt-note tt-warn">이 계수는 −40 ~ 50 °C에서 검증된 값입니다. 범위 밖은 참고값으로만 쓰십시오.</p>';
      h += '<p class="tt-note">해수면 기압 기준 계산값입니다. 압축공기처럼 압력이 다른 곳의 노점(가압 노점)은 노점계로 직접 측정하십시오.</p>';
      out.innerHTML = h;
    }
    seg(w, '.tt-seg', function (v) { mode = v; Array.prototype.forEach.call(w.querySelectorAll('[data-m]'), function (x) { x.hidden = x.getAttribute('data-m') !== v; }); run(); });
    w.addEventListener('input', run); run();
  }

  /* ---------- 2. 매핑 센서 개수 ---------- */
  function heightsFor(H) {
    if (H <= 3.6) return [0.3, Math.min(1.2, H / 2), Math.min(3.0, Math.max(H - 0.3, 1.5))];
    var a = [0.3]; for (var k = 1; 1.8 * k <= H - 0.5; k++) a.push(+(1.8 * k).toFixed(1)); return a;
  }
  function mapping(host) {
    var w = shell('온도 매핑 센서 개수 계산기', 'WHO TRS 961 Annex 9 Supplement 8 · FD X15-140 배치 방식', ''
      + '<div class="tt-f"><div class="tt-seg" role="group" aria-label="대상"><button type="button" data-v="room" aria-pressed="true">창고·보관실</button><button type="button" data-v="box">챔버·냉장고·냉동고</button></div></div>'
      + '<div class="tt-f"><label>크기 (가로 × 세로 × 높이)</label><div class="tt-row"><input id="tt-ml" type="number" step="0.1" min="0.1" value="30" aria-label="가로"><span class="tt-u">×</span><input id="tt-mw" type="number" step="0.1" min="0.1" value="20" aria-label="세로"><span class="tt-u">×</span><input id="tt-mh" type="number" step="0.1" min="0.1" value="6" aria-label="높이"><span class="tt-u">m</span></div></div>'
      + '<div class="tt-f" data-m="room"><label for="tt-ms">격자 간격</label><select id="tt-ms"><option value="5">5 m (온도 차가 큰 곳, 냉장·냉동 창고)</option><option value="7.5">7.5 m</option><option value="10" selected>10 m (공조가 고른 상온 창고)</option><option value="20">20 m (아주 큰 시설)</option></select></div>'
      + '<div class="tt-f" data-m="room"><label><input id="tt-mc" type="checkbox" style="width:auto;margin-right:6px">가운데 바닥에도 팔레트를 쌓습니다</label></div>'
      + '<div class="tt-f"><label><input id="tt-mx" type="checkbox" checked style="width:auto;margin-right:6px">제어 센서 옆·문 앞·공조 토출구에 1개씩 추가</label></div>', 'mapping');
    host.replaceWith(w);
    var mode = 'room', out = q(w, '.tt-out');
    function run() {
      var L = num(q(w, '#tt-ml').value), W = num(q(w, '#tt-mw').value), H = num(q(w, '#tt-mh').value), extra = q(w, '#tt-mx').checked, h = '';
      if (!(L > 0 && W > 0 && H > 0)) { out.innerHTML = '<p class="tt-note">크기를 입력하십시오.</p>'; return; }
      var V = L * W * H;
      if (mode === 'box') {
        var n = V <= 2 ? 9 : 15, ex = extra ? 1 : 0;
        h += '<div class="tt-lab">권장 센서 수</div><div class="tt-big">' + (n + ex) + '<small>개</small></div><div class="tt-kv"><span>내부 부피</span><b>' + f(V, 2) + ' m³</b>'
          + '<span>기본 배치</span><b>' + (n === 9 ? '모서리 8 + 중앙 1' : '모서리 8 + 면 중앙 6 + 중앙 1') + '</b>' + (ex ? '<span>제어 센서 옆</span><b>1</b>' : '') + '</div>';
        if (V > 20) h += '<p class="tt-note tt-warn">20 m³를 넘으면 워크인 냉장실처럼 격자로 배치하십시오. 위쪽 "창고·보관실"로 바꿔 계산하면 됩니다.</p>';
        h += '<p class="tt-note">2 m³ 이하는 9점, 2 ~ 20 m³는 15점이 프랑스 FD X15-140 방식이며, ISPE 지침은 제어 센서 옆에도 한 점을 두도록 권합니다. 매핑은 문 열림·제상 주기가 들어가도록 최소 24시간 이상, 기록 간격은 1 ~ 5분이 일반적입니다.</p>';
      } else {
        var s = num(q(w, '#tt-ms').value), nx = Math.max(2, Math.ceil(L / s) + 1), ny = Math.max(2, Math.ceil(W / s) + 1), hs = heightsFor(H);
        var base = nx * ny * hs.length, c = q(w, '#tt-mc').checked ? hs.length : 0, ex2 = extra ? 3 : 0, tot = base + c + ex2;
        h += '<div class="tt-lab">권장 센서 수</div><div class="tt-big">' + tot + '<small>개</small></div><div class="tt-kv">'
          + '<span>평면 격자</span><b>' + nx + ' × ' + ny + ' = ' + nx * ny + '곳</b><span>높이 단</span><b>' + hs.length + '단 (' + hs.map(function (x) { return f(x, 1); }).join(' · ') + ' m)</b>'
          + '<span>격자 센서</span><b>' + base + '</b>' + (c ? '<span>가운데 팔레트</span><b>' + c + '</b>' : '') + (ex2 ? '<span>제어 센서·문·토출구</span><b>' + ex2 + '</b>' : '') + '</div>';
        h += '<p class="tt-note">WHO Supplement 8은 5 ~ 10 m마다 격자로 두고, 천장 3.6 m 이하는 바닥·1.2 m·3.0 m 세 단, 6 m 높이는 0.3·1.8·3.6·5.4 m 네 단을 예로 듭니다. 더 높은 곳은 같은 1.8 m 간격으로 늘린 값입니다. 상온 창고는 평일 5일과 주말 2일을 포함해 최소 7일 연속 측정하고, 기록 간격은 1 ~ 15분으로 모두 같게 맞춥니다. 계절 차가 큰 곳은 여름과 겨울에 각각 매핑합니다.</p>';
      }
      h += '<p class="tt-note">이 값은 출발점입니다. 선반 구조, 공기 흐름, 과거 일탈 위치에 따라 늘리거나 줄이고, 그 근거를 매핑 계획서에 적으십시오.</p>';
      out.innerHTML = h;
    }
    seg(w, '.tt-seg', function (v) {
      mode = v; Array.prototype.forEach.call(w.querySelectorAll('[data-m]'), function (x) { x.hidden = x.getAttribute('data-m') !== v; });
      if (v === 'box') { q(w, '#tt-ml').value = 0.7; q(w, '#tt-mw').value = 0.7; q(w, '#tt-mh').value = 1.8; } else { q(w, '#tt-ml').value = 30; q(w, '#tt-mw').value = 20; q(w, '#tt-mh').value = 6; }
      run();
    });
    w.addEventListener('input', run); w.addEventListener('change', run); run();
  }

  /* ---------- 3. MKT ---------- */
  function mkt(host) {
    var w = shell('평균 동적 온도(MKT) 계산기', 'USP <1079.2> · ICH Q1A(R2) 정의, ΔH 기본값 83.144 kJ/mol', ''
      + '<div class="tt-f"><label for="tt-kd">온도 기록 붙여넣기</label><textarea id="tt-kd" spellcheck="false" placeholder="로거에서 내보낸 값을 붙여 넣으십시오. 한 줄에 하나, 또는 날짜·시간이 섞인 줄도 됩니다.">23.1\n24.5\n26.8\n25.2\n22.9\n24.0\n27.5\n25.6</textarea></div>'
      + '<div class="tt-f"><label for="tt-kc">여러 숫자가 있는 줄에서 쓸 값</label><select id="tt-kc"><option value="last" selected>줄의 마지막 숫자</option><option value="first">줄의 첫 숫자</option></select></div>'
      + '<div class="tt-f"><label for="tt-ke">활성화 에너지 ΔH</label><div class="tt-row"><input id="tt-ke" type="number" step="0.001" value="83.144"><span class="tt-u">kJ/mol</span></div></div>'
      + '<div class="tt-f"><label for="tt-kl">허용 상한 (선택)</label><div class="tt-row"><input id="tt-kl" type="number" step="0.1" value="25"><span class="tt-u">°C</span></div></div>', 'mkt');
    host.replaceWith(w);
    var out = q(w, '.tt-out');
    function run() {
      var pick = q(w, '#tt-kc').value, vals = [];
      q(w, '#tt-kd').value.split(/\r?\n/).forEach(function (ln) {
        var m = ln.replace(/(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/g, ' ').replace(/\d{1,2}:\d{2}(:\d{2})?/g, ' ').match(/-?\d+(?:[.,]\d+)?/g);
        if (m && m.length) { var v = num(pick === 'first' ? m[0] : m[m.length - 1]); if (isFinite(v) && v > -100 && v < 200) vals.push(v); }
      });
      var dH = num(q(w, '#tt-ke').value) * 1000, R = 8.3144598, lim = num(q(w, '#tt-kl').value);
      if (vals.length < 2 || !(dH > 0)) { out.innerHTML = '<p class="tt-note">온도 값을 두 개 이상 넣으십시오.</p>'; return; }
      var s = 0, mn = Infinity, mx = -Infinity, sum = 0, over = 0;
      vals.forEach(function (t) { var T = t + 273.15; s += Math.exp(-dH / (R * T)); sum += t; if (t < mn) mn = t; if (t > mx) mx = t; if (isFinite(lim) && t > lim) over++; });
      var M = (dH / R) / (-Math.log(s / vals.length)) - 273.15, avg = sum / vals.length;
      var h = '<div class="tt-lab">평균 동적 온도 (MKT)</div><div class="tt-big">' + f(M, 2) + '<small>°C</small></div><div class="tt-kv">'
        + '<span>측정값 수</span><b>' + vals.length.toLocaleString('ko-KR') + '</b><span>산술 평균</span><b>' + f(avg, 2) + ' °C</b><span>최저 / 최고</span><b>' + f(mn, 1) + ' / ' + f(mx, 1) + ' °C</b>'
        + (isFinite(lim) ? '<span>상한 초과 값</span><b>' + over + '개</b>' : '') + '</div>';
      if (isFinite(lim)) h += M <= lim ? '<span class="tt-flag tt-ok">MKT가 상한 ' + f(lim, 1) + ' °C 이하</span>' : '<span class="tt-flag tt-bad">MKT가 상한 ' + f(lim, 1) + ' °C 초과</span>';
      h += '<p class="tt-note">MKT는 온도가 오르내린 기간 전체가 제품에 준 열 부담을 하나의 온도로 바꾼 값입니다. 측정 간격이 일정한 기록에 쓰십시오. 냉장(2 ~ 8 °C) 제품의 일탈을 MKT 하나로 정당화하지 말고, 제조사 안정성 자료와 함께 판단하십시오.</p>';
      out.innerHTML = h;
    }
    w.addEventListener('input', run); w.addEventListener('change', run); run();
  }

  /* ---------- 4. TUR ---------- */
  function tur(host) {
    var w = shell('교정 정확도 비율(TUR) 계산기', 'ANSI/NCSL Z540.3 정의 · 권장 4 : 1 이상', ''
      + '<div class="tt-f"><label for="tt-tt">피교정 장비 허용오차 (±)</label><div class="tt-row"><input id="tt-tt" type="number" step="any" min="0" value="0.5"><select id="tt-tu" style="width:110px"><option>°C</option><option>%RH</option><option>kPa</option><option>bar</option><option>V</option><option>mA</option><option>Ω</option><option>기타</option></select></div></div>'
      + '<div class="tt-f"><label for="tt-tk">교정 과정의 확장불확도 U (k = 2, ±)</label><div class="tt-row"><input id="tt-tk" type="number" step="any" min="0" value="0.1"><span class="tt-u" id="tt-tu2">°C</span></div></div>'
      + '<div class="tt-f"><label for="tt-ta">기준기 정확도 (±, 선택: TAR 비교용)</label><div class="tt-row"><input id="tt-ta" type="number" step="any" min="0" placeholder="예: 0.05"><span class="tt-u" id="tt-tu3">°C</span></div></div>', 'tur');
    host.replaceWith(w);
    var out = q(w, '.tt-out');
    function run() {
      var u = q(w, '#tt-tu').value; q(w, '#tt-tu2').textContent = u; q(w, '#tt-tu3').textContent = u;
      var T = num(q(w, '#tt-tt').value), U = num(q(w, '#tt-tk').value), A = num(q(w, '#tt-ta').value), h = '';
      if (!(T > 0 && U > 0)) { out.innerHTML = '<p class="tt-note">허용오차와 불확도를 입력하십시오.</p>'; return; }
      var r = (2 * T) / (2 * U);
      h += '<div class="tt-lab">TUR</div><div class="tt-big">' + f(r, 2) + '<small>: 1</small></div>';
      h += r >= 4 ? '<span class="tt-flag tt-ok">4 : 1 이상: 단순 합부 판정 가능</span>' : r >= 2 ? '<span class="tt-flag tt-warn">4 : 1 미만: 보호대역(가드밴드) 적용 검토</span>' : '<span class="tt-flag tt-bad">2 : 1 미만: 기준기·방법 재검토 권장</span>';
      h += '<div class="tt-bar" aria-hidden="true"><i style="width:' + Math.min(100, r / 6 * 100) + '%"></i></div><div class="tt-kv"><span>허용 범위 폭</span><b>' + f(2 * T, 4).replace(/0+$/, '').replace(/[.]$/, '') + ' ' + u + '</b><span>불확도 폭 (2U)</span><b>' + f(2 * U, 4).replace(/0+$/, '').replace(/[.]$/, '') + ' ' + u + '</b>';
      if (A > 0) h += '<span>TAR (허용오차 ÷ 기준기 정확도)</span><b>' + f(T / A, 2) + ' : 1</b>';
      h += '<span>4 : 1에 필요한 U</span><b>≤ ' + (T / 4).toPrecision(3) + ' ' + u + '</b></div>';
      if (r < 4) h += '<p class="tt-note">단순 보호대역 예시: 합격 한계를 허용오차 ± ' + T + ' 에서 ± ' + (T - U).toPrecision(3) + ' ' + u + '(허용오차 − U)로 좁히면 잘못 합격시킬 위험이 줄어듭니다. 적용 방식은 교정 기관과 고객이 미리 합의하십시오.</p>';
      h += '<p class="tt-note">TUR은 기준기 사양만 보는 TAR과 달리, 기준기·환경·반복성을 모두 합친 교정 과정의 불확도로 계산합니다. KOLAS 교정성적서의 확장불확도 값을 그대로 넣으면 됩니다.</p>';
      out.innerHTML = h;
    }
    w.addEventListener('input', run); w.addEventListener('change', run); run();
  }

  /* ---------- 5. 매핑 준비 점검표 ---------- */
  var CK = [
    ['계획', ['매핑 목적·범위·합격 기준(온도 범위)을 계획서에 적었다', '구역 도면에 선반·팔레트·문·공조기·제어 센서 위치를 표시했다', '계절 차가 큰 곳은 여름·겨울 매핑을 따로 계획했다', '빈 상태와 적재 상태 중 어느 조건으로 할지 정했다']],
    ['장비', ['로거마다 유효한 교정성적서(측정 범위 포함)가 있다', '모든 로거의 기록 간격을 같게 맞췄다(1 ~ 15분)', '로거 시계를 한 기준 시간에 맞췄다', '배터리·메모리가 측정 기간 전체를 버틴다']],
    ['배치', ['격자 간격과 높이 단을 정하고 위치 번호를 붙였다', '문 앞·공조 토출구·제어 센서 옆에 로거를 더 두었다', '벽·천장·조명에 직접 닿지 않게 고정했다', '배치 사진을 위치 번호와 함께 남겼다']],
    ['측정', ['상온 창고는 평일 5일·주말 2일을 포함해 7일 이상 측정한다', '문 열림·제상·정전 복귀 시험을 따로 기록한다', '측정 중 출입·하역·설비 점검 내용을 일지에 적는다']],
    ['보고', ['위치별 최고·최저·평균과 핫스팟·콜드스팟을 표로 정리했다', '일탈 위치와 원인, 조치(보관 금지 구역 지정 등)를 적었다', '상시 감시 센서 위치를 매핑 결과로 정했다', '재매핑 조건(설비 변경, 배치 변경, 주기)을 정했다']]
  ];
  function mapcheck(host) {
    var html = '<div class="tt-ck">' + CK.map(function (g, gi) {
      return '<h5>' + (gi + 1) + '. ' + g[0] + '</h5><ul>' + g[1].map(function (t, i) { return '<li><label><input type="checkbox" data-k="' + gi + '-' + i + '">' + t + '</label></li>'; }).join('') + '</ul>';
    }).join('') + '</div>';
    var w = shell('온도 매핑 준비 점검표', 'WHO TRS 961 Annex 9 Supplement 8 기준으로 정리', html, 'mapcheck');
    host.replaceWith(w);
    var out = q(w, '.tt-out'), boxes = w.querySelectorAll('.tt-ck input'), KEY = 'tessol_mapcheck_v1';
    try { var saved = JSON.parse(localStorage.getItem(KEY) || '{}'); Array.prototype.forEach.call(boxes, function (b) { b.checked = !!saved[b.getAttribute('data-k')]; }); } catch (e) {}
    function run() {
      var n = 0, st = {}; Array.prototype.forEach.call(boxes, function (b) { if (b.checked) { n++; st[b.getAttribute('data-k')] = 1; } });
      try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
      var miss = []; CK.forEach(function (g, gi) { g[1].forEach(function (t, i) { if (!st[gi + '-' + i]) miss.push(g[0] + ': ' + t); }); });
      out.innerHTML = '<div class="tt-lab">준비 상태</div><div class="tt-big">' + n + '<small>/ ' + boxes.length + '</small></div><div class="tt-bar"><i style="width:' + (n / boxes.length * 100) + '%"></i></div>'
        + (miss.length ? '<p class="tt-note"><b>남은 항목</b><br>' + miss.slice(0, 8).join('<br>') + (miss.length > 8 ? '<br>외 ' + (miss.length - 8) + '개' : '') + '</p>' : '<span class="tt-flag tt-ok">모든 항목을 확인했습니다</span>')
        + '<button type="button" class="tt-btn">인쇄하기</button><p class="tt-note">체크 상태는 이 브라우저에만 저장됩니다.</p>';
      q(out, '.tt-btn').onclick = function () { window.print(); };
    }
    w.addEventListener('change', run); run();
  }


  /* ---------- 6. 규정별 온도 관리 점검표 ---------- */
  var RG = {
    kgsp: ['의약품 유통(KGSP)', '「의약품 등의 안전에 관한 규칙」 별표 6 의약품 유통품질 관리기준', [
      ['적정 온도·습도를 유지할 시설과, 필요하면 공기조절설비를 갖추었다', '별표 6 Ⅰ.3.가.6)'],
      ['일정 온도 유지 의약품은 자동온도기록장치가 달린 냉장·냉동설비에 따로 보관한다', '별표 6 Ⅰ.3.가.6)'],
      ['용기·포장에 적힌 저장온도가 항상 유지되고, 냉장·냉동 의약품은 구분 보관한다', '별표 6 Ⅰ.7.다.4)'],
      ['저온·항온 보존 자동장치를 계획에 따라 정기적으로 교정·성능점검하고 기록한다', '별표 6 Ⅰ.3.라'],
      ['보관상태를 정기적으로 확인·점검하고 결과를 기록한다', '별표 6 Ⅰ.7.다.7)'],
      ['냉장·냉동 의약품 운송 용기·차량에 자동온도기록장치 등 저장온도 입증 장치를 갖춘다', '별표 6 Ⅰ.7.마.2)'],
      ['운송 기록에 자동온도기록장치의 저장온도 기록을 포함해 보관한다', '별표 6 Ⅰ.7.마.7)'],
      ['온도 기록 등 문서를 2년간 보존하고, 전자문서는 권한자만 변경하며 백업한다', '별표 6 Ⅰ.6.나'],
      ['기록 수정 시 수정 전 내용이 보이게 하고 사유·날짜·서명을 남긴다', '별표 6 Ⅰ.6.가.4)'],
      ['해마다 자율점검을 하고 개선 요구사항은 기한을 정해 개선한다', '별표 6 Ⅰ.10'],
      ['생물학적제제등은 보관시설 온도를 매일 2회 이상 확인한다', '생물학적 제제 등의 제조ㆍ판매관리 규칙 제5조'],
      ['생물학적제제등 수송설비는 계절·거리·시간을 고려해 검증하고 문서화한다', '같은 규칙 제6조, 보관 및 수송에 관한 규정 제4조']
    ]],
    kgmp: ['의약품 제조(KGMP)', '「의약품 등의 안전에 관한 규칙」 별표 1 의약품 제조 및 품질관리기준', [
      ['제조·보관 조건의 온도·습도 유지 여부를 정기적으로 점검하고 기록한다', '별표 1 2.3'],
      ['공기조화장치 성능을 정기적으로 점검하고 작업실 차압을 유지한다', '별표 1 2.3 나목'],
      ['원자재·반제품·완제품을 품질에 영향이 없는 조건에서 보관한다', '별표 1 10.2 바목'],
      ['중요 기계·설비를 교정하고 적격성 평가를 하며 작동 절차를 문서화한다', '별표 1 2.1 아목'],
      ['시험기기·계측기·기록계를 계획서에 따라 정기적으로 교정하고 기록한다', '별표 1 7.1 아목'],
      ['제조관리기준서에 계측기 교정방법과 설비 적격성 평가 방법을 넣었다', '별표 1 4.3 나목'],
      ['자동화장치를 정기 교정·성능점검하고, 기록 변경은 권한자만 하며 따로 보관한다', '별표 1 2.2'],
      ['설비 설치·환경 변경 시 밸리데이션계획서에 따라 밸리데이션하고 보고서를 둔다', '별표 1 6.1'],
      ['공기조화장치 등 제조지원설비 밸리데이션과 컴퓨터시스템 밸리데이션을 한다', '별표 1 6.5, 6.6'],
      ['일탈·기준일탈이 생기면 원인을 조사해 처리하고 기록한다', '별표 1 7.1 나목'],
      ['설비 변경 시 품질 영향을 검토해 문서화한다(변경관리)', '별표 1 12 가목'],
      ['기록문서를 제품 유효기한 또는 사용기한 경과 후 1년간 보존한다', '별표 1 5.2 가목']
    ]],
    haccp: ['식품 HACCP·냉장냉동', '「식품 및 축산물 안전관리인증기준」·「식품의 기준 및 규격」', [
      ['보관 온도를 식품공전 기준(냉장 0 ~ 10 °C, 냉동 −18 °C 이하, 품목별 별도 기준)에 맞췄다', '식품의 기준 및 규격 제2. 4.'],
      ['냉장·냉동 온도는 내부온도 측정값 중 가장 높은 값으로 판단한다', '식품의 기준 및 규격 제1. 3. 36)'],
      ['냉장·냉동시설 온도를 밖에서 볼 수 있고, 센서를 가장 높게 측정되는 곳에 달았다', 'HACCP 고시 별표 1 Ⅰ.33'],
      ['공정별 온도 관리계획을 세우고 온도계를 설치했다', 'HACCP 고시 별표 1 Ⅰ.16'],
      ['가열·냉각 시설에 온도 측정·기록 장치를 두거나 주기를 정해 측정·기록한다', 'HACCP 고시 별표 1 Ⅰ.31'],
      ['냉장·냉동·가열 시설의 온도측정 장치를 연 1회 이상 교정한다', 'HACCP 고시 별표 1 Ⅰ.49'],
      ['운송차량은 냉장 10 °C 이하, 냉동 −18 °C 이하를 유지하고 온도 기록 장치를 단다', 'HACCP 고시 별표 1 Ⅰ.42'],
      ['CCP마다 한계기준, 모니터링, 개선조치, 검증 절차를 정해 운영한다', 'HACCP 고시 제6조'],
      ['HACCP 기록을 2년간 보관하고 작성자가 일시·이름을 적고 서명한다', 'HACCP 고시 제8조']
    ]]
  };
  function regcheck(host) {
    var w = shell('규정별 온도 관리 점검표', 'KGSP · KGMP · 식품 HACCP, 조항 근거 표기 (2026년 11월 확인)', '<div class="tt-f"><div class="tt-seg" role="group" aria-label="규정"><button type="button" data-v="kgsp" aria-pressed="true">의약품 유통</button><button type="button" data-v="kgmp">의약품 제조</button><button type="button" data-v="haccp">식품 HACCP</button></div></div><div class="tt-ck"></div>', 'regcheck');
    host.replaceWith(w);
    var cur = 'kgsp', out = q(w, '.tt-out'), ck = q(w, '.tt-ck'), KEY = 'tessol_regcheck_v1', st = {};
    try { st = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
    function draw() {
      var g = RG[cur];
      ck.innerHTML = '<p class="tt-note" style="margin-top:0">' + g[1] + '</p><ul>' + g[2].map(function (x, i) { var k = cur + '-' + i;
        return '<li><label><input type="checkbox" data-k="' + k + '"' + (st[k] ? ' checked' : '') + '><span>' + x[0] + '<br><small style="color:#5b5b5f">근거: ' + x[1] + '</small></span></label></li>'; }).join('') + '</ul>';
      run();
    }
    function run() {
      var g = RG[cur], n = 0, miss = [];
      g[2].forEach(function (x, i) { if (st[cur + '-' + i]) n++; else miss.push(x[0]); });
      out.innerHTML = '<div class="tt-lab">' + g[0] + ' 확인 상태</div><div class="tt-big">' + n + '<small>/ ' + g[2].length + '</small></div><div class="tt-bar"><i style="width:' + (n / g[2].length * 100) + '%"></i></div>'
        + (miss.length ? '<p class="tt-note"><b>남은 항목</b><br>' + miss.slice(0, 6).join('<br>') + (miss.length > 6 ? '<br>외 ' + (miss.length - 6) + '개' : '') + '</p>' : '<span class="tt-flag tt-ok">모든 항목을 확인했습니다</span>')
        + '<button type="button" class="tt-btn">인쇄하기</button><p class="tt-note">요약 점검표입니다. 판단은 법령 원문과 품목 허가사항을 기준으로 하십시오. 체크 상태는 이 브라우저에만 저장됩니다.</p>';
      q(out, '.tt-btn').onclick = function () { window.print(); };
    }
    ck.addEventListener('change', function (e) { var k = e.target.getAttribute('data-k'); if (!k) return; if (e.target.checked) st[k] = 1; else delete st[k]; try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (er) {} run(); });
    seg(w, '.tt-seg', function (v) { cur = v; draw(); });
    draw();
  }


  var PPL = {
    seol: { '@type': 'Person', name: '설대환', jobTitle: '교정사업부 교정1팀 팀장', url: 'https://www.tessol.com/about/experts#seol', worksFor: { '@id': 'https://www.tessol.com/#organization' } },
    yang: { '@type': 'Person', name: '양도현', jobTitle: '밸리데이션사업부 총괄', url: 'https://www.tessol.com/about/experts#yang', worksFor: { '@id': 'https://www.tessol.com/#organization' } },
    kim: { '@type': 'Person', name: '김동신', jobTitle: '영업본부 계측기사업부', url: 'https://www.tessol.com/about/experts#kim', worksFor: { '@id': 'https://www.tessol.com/#organization' } }
  };
  var REVBY = { 'dew-point-calculator': 'seol', 'tur-calculator': 'seol', 'temperature-mapping-sensor-calculator': 'yang', 'temperature-mapping-checklist': 'yang', 'temperature-regulation-checklist': 'yang', 'mkt-calculator': 'kim' };
  function faqLd() {
    var qs = document.querySelectorAll('.tessol-faq .faq-item');
    if (!qs.length) return null;
    return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: Array.prototype.map.call(qs, function (li) {
      var qn = li.querySelector('.faq-item__subject'), an = li.querySelector('.faq-item__answer');
      return { '@type': 'Question', name: qn ? qn.textContent.replace(/\u2060/g, '').trim() : '', acceptedAnswer: { '@type': 'Answer', text: an ? an.textContent.replace(/\u2060/g, '').replace(/^\s*A\.\s*/, '').trim() : '' } };
    }) };
  }
  function addLd(ld) { ld.forEach(function (o) { if (!o) return; var sc = document.createElement('script'); sc.type = 'application/ld+json'; sc.textContent = JSON.stringify(o); document.head.appendChild(sc); }); }
  function seoReport() {
    if (!/^\/report\//.test(location.pathname) || document.getElementById('tt-report-ld')) return;
    var t = document.querySelector('.editorjs-content h1, .editorjs-content h2');
    if (t && !document.querySelector('h1')) { var h1 = document.createElement('h1'); h1.className = t.className; h1.innerHTML = t.innerHTML; t.parentNode.replaceChild(h1, t); t = h1; }
    var name = (t ? t.textContent : document.title).replace(/\u2060/g, '').trim(), url = location.origin + location.pathname;
    var m = name.match(/(20\d\d)/), yr = m ? m[1] : '';
    var art = { '@context': 'https://schema.org', '@type': 'Article', headline: name, url: url, mainEntityOfPage: url, inLanguage: 'ko-KR',
      description: (document.querySelector('meta[name=description]') || {}).content || '',
      datePublished: '2026-11-22', dateModified: '2026-11-22',
      author: { '@id': 'https://www.tessol.com/#organization' }, publisher: { '@id': 'https://www.tessol.com/#organization' },
      reviewedBy: [PPL.seol, PPL.yang, PPL.kim], about: ['KOLAS 공인교정', '온도 매핑', '밸리데이션', '산업용 IoT'] };
    if (yr) art.temporalCoverage = '2025-01-01/2026-10-31';
    var bc = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: '홈', item: location.origin + '/' }, { '@type': 'ListItem', position: 2, name: name, item: url }] };
    addLd([faqLd(), art, bc]);
    var mk = document.createElement('meta'); mk.id = 'tt-report-ld'; document.head.appendChild(mk);
  }

  function seoTools() {
    try { seoReport(); } catch (e) {}
    if (!/^\/tools\//.test(location.pathname)) return;
    var t = document.querySelector('.tt-head h1') || document.querySelector('.tessol-hero__title');
    if (t && !document.querySelector('h1')) { var h1 = document.createElement('h1'); h1.className = t.className; h1.innerHTML = t.innerHTML; t.parentNode.replaceChild(h1, t); }
    var name = (t ? t.textContent : document.title).replace(/⁠/g, '').trim(), url = location.origin + location.pathname, ld = [];
    var qs = document.querySelectorAll('.tessol-faq .faq-item');
    if (qs.length) ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: Array.prototype.map.call(qs, function (li) {
      var qn = li.querySelector('.faq-item__subject'), an = li.querySelector('.faq-item__answer');
      return { '@type': 'Question', name: qn ? qn.textContent.trim() : '', acceptedAnswer: { '@type': 'Answer', text: an ? an.textContent.replace(/^\s*A\.\s*/, '').trim() : '' } };
    }) });
    if (document.querySelector('.tt')) ld.push({ '@context': 'https://schema.org', '@type': 'WebApplication', name: name, url: url, applicationCategory: 'BusinessApplication', operatingSystem: 'Web', inLanguage: 'ko-KR', isAccessibleForFree: true,
      description: (document.querySelector('meta[name=description]') || {}).content || '', offers: { '@type': 'Offer', price: '0', priceCurrency: 'KRW' }, provider: { '@id': 'https://www.tessol.com/#organization' } });
    var rv = REVBY[location.pathname.replace(/\/$/, '').split('/').pop()];
    if (rv && ld.length) { var wa = ld[ld.length - 1]; if (wa['@type'] === 'WebApplication') wa.reviewedBy = PPL[rv]; }
    var bc = [{ '@type': 'ListItem', position: 1, name: '홈', item: location.origin + '/' }, { '@type': 'ListItem', position: 2, name: '실무 계산 도구', item: location.origin + '/tools/calculators' }];
    if (!/\/tools\/calculators\/?$/.test(location.pathname)) bc.push({ '@type': 'ListItem', position: 3, name: name, item: url });
    ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: bc });
    ld.forEach(function (o) { var sc = document.createElement('script'); sc.type = 'application/ld+json'; sc.textContent = JSON.stringify(o); document.head.appendChild(sc); });
  }

  var TOOLS = { dewpoint: dewpoint, mapping: mapping, mkt: mkt, tur: tur, mapcheck: mapcheck, regcheck: regcheck };
  function boot() {
    try { layout(); } catch (e) {}
    var marks = [];
    Array.prototype.forEach.call(document.querySelectorAll('p, div.ce-paragraph'), function (p) {
      var m = (p.textContent || '').trim().match(/^\[\[TESSOL-TOOL:([a-z]+)\]\]$/i);
      if (m && TOOLS[m[1].toLowerCase()]) marks.push([p, m[1].toLowerCase()]);
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-tessol-tool]'), function (d) { if (TOOLS[d.getAttribute('data-tessol-tool')]) marks.push([d, d.getAttribute('data-tessol-tool')]); });
    if (!marks.length) { try { seoTools(); } catch (e) {} return; }
    if (!document.getElementById('tt-css')) { var s = document.createElement('style'); s.id = 'tt-css'; s.textContent = CSS; document.head.appendChild(s); }
    marks.forEach(function (x) { try { TOOLS[x[1]](x[0]); } catch (e) { if (window.console) console.warn('tessol-tools', x[1], e); } });
    try { seoTools(); } catch (e) {}
  }
  window.TessolTools = { boot: boot, calc: { dewFrom: dewFrom, rhFrom: rhFrom, frostFrom: frostFrom, heightsFor: heightsFor } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
/* 제품 구성 선택기: 본문에 [[TESSOL-TOOL:config]]가 있으면 tessol-config.min.js를 같은 경로에서 불러옵니다(2026-11-22). */
/* 데이터 판 고정(2026-12-21): 구성 선택기·비교표(cmp/)·PDF 번호표는 코드 판이 바뀌어도 아래 고정 판 주소에서 읽음. jsDelivr가 새 판 주소의 파일을 한동안 거절(429)하는 일을 피하기 위함. cmp/·cfg/·pdfdocs/ 데이터를 바꾸면 이 고정 판(2ae83241c718b2c4911e998c1745945e5f27b561)도 새 커밋으로 바꿔야 반영됨 */
(function () { var c = document.currentScript, src = (c && c.src || '').replace(/@[0-9a-f]{7,40}\//,'@'+(window.__TT_DATA||'2ae83241c718b2c4911e998c1745945e5f27b561')+'/'), n = 0, done = false; if (!src) return; function go() { if (done) return; if (document.body && document.body.textContent.indexOf('[[TESSOL-TOOL:config') >= 0) { done = true; var u = src.replace(/tessol-tools(\.min)?\.js/, 'tessol-config.min.js'), H = ['', 'fastly.', 'gcore.'], t = 0; (function ld() { var s = document.createElement('script'); s.src = t ? u.replace('//cdn.jsdelivr.net/', '//' + H[t] + 'jsdelivr.net/') : u; s.onerror = function () { if (++t < H.length) setTimeout(ld, 400); }; document.body.appendChild(s); })(); } else if (++n < 3) setTimeout(go, 500); } go(); document.addEventListener('DOMContentLoaded', go); window.addEventListener('load', go); window.addEventListener('pageshow', go); document.addEventListener('hah:content-swapped', function () { if (!done) { n = 0; go(); } }); })();

/* (주)테솔 교정신청서 다운로드(/cal/request/forms) — 버튼에 서식 파일 연결 v2 (2026-11-23)
   클릭 즉시 파일 주소로 이동해 내려받음(비동기 내려받기는 크롬이 자동 다운로드로 막을 수 있음) */
(function () {
  'use strict';
  if (window.__TESSOL_ZR || window.__TESSOL_CALFORMS || !/^\/cal\/request\/forms\/?$/.test(location.pathname)) return;
  window.__TESSOL_CALFORMS = 2;
  var B = 'https://raw.githubusercontent.com/ehdtlsdlek320-dot/tessol-tools/8382097094624a2f5d022878aa75dd57446007dc/forms/';
  var F = {
    kolas: {
      DOCX: '(주)테솔_교정신청서_TS-CQP-09_서식01_Rev.03.docx',
      PDF: '(주)테솔_교정신청서_TS-CQP-09_서식01_Rev.03.pdf'
    },
    other: {
      DOCX: '(주)테솔_오염제거_자가선언서_TS-CQP-09_서식02_Rev.00.docx'
    }
  };
  function bind() {
    [].forEach.call(document.querySelectorAll('.cal-forms__card'), function (card) {
      var t = card.querySelector('.cal-forms__card-title');
      var set = F[t && t.id === 'cal-forms-kolas' ? 'kolas' : 'other'];
      [].forEach.call(card.querySelectorAll('.cal-forms__btn'), function (btn) {
        var k = (btn.textContent.match(/HWP|DOCX|PDF/) || [])[0], name = k && set[k];
        if (!name || btn.__tf) return;
        btn.__tf = 1;
        btn.setAttribute('data-file', name);
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          var a = document.createElement('a');
          a.href = B + encodeURIComponent(name); a.rel = 'noopener';
          document.body.appendChild(a); a.click(); a.remove();
        });
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind); else bind();
})();

/* 견적 문의 자동 기입(2026-11-23): 제품 상세의 견적·문의 링크에 ?p=제품명 | 모델 | 주소 를 붙입니다. Move 문의 양식이 이 값(과 구성 선택기의 ?cfg=)을 읽어 제목·문의 내용을 채웁니다. */
(function () {
  function fix() {
    if (!/^\/products\/[^\/]+\/[^\/]+\/[^\/]+/.test(location.pathname)) return;
    var t = document.querySelector('.pview-summary__title'), name = t ? t.textContent.replace(/\s+/g, ' ').trim() : '';
    if (!name) return;
    var model = '';
    Array.prototype.forEach.call(document.querySelectorAll('.pview-meta__row'), function (r) { var dt = r.querySelector('dt'), dd = r.querySelector('dd'); if (dt && dd && /^MODEL$/i.test(dt.textContent.trim())) model = dd.textContent.replace(/\s+/g, ' ').trim(); });
    var v = (name + ' | ' + model + ' | ' + location.pathname).slice(0, 300), q = '?p=' + encodeURIComponent(v);
    try { var g = document.querySelector('a.pview-btn[href*="/support/quote/"]'), m = g && g.getAttribute('href').match(/\/support\/quote\/(\d+)/); if (m) sessionStorage.setItem('tessol_qp', JSON.stringify({ id: m[1], v: v })); } catch (e) {}
    Array.prototype.forEach.call(document.querySelectorAll('a[href*="/support/quote"]'), function (a) {
      if (a.closest('header, footer, nav, .tq')) return;
      var h = a.getAttribute('href') || ''; if (h.indexOf('?') > -1 && h.indexOf('?p=') < 0) return;
      a.setAttribute('href', h.split('?')[0] + q);
    });
  }
  function go() { var n = 0; (function r() { fix(); if (++n < 8) setTimeout(r, 600); })(); }
  if (!window.__TESSOL_QP) { window.__TESSOL_QP = 1; var pre = function (e) { var a = e.target && e.target.closest && e.target.closest('a[href*="/support/quote"]'); if (a) fix(); }; ['pointerdown', 'touchstart', 'mousedown', 'focusin', 'click'].forEach(function (ev) { window.addEventListener(ev, pre, true); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  document.addEventListener('hah:content-swapped', go);
})();
/* FAQ 구조화 데이터: 화면의 FAQ(.faq-item)를 읽어 FAQPage JSON-LD를 넣습니다. 서버가 이미 FAQPage를 출력한 페이지(제품 상세)와 /tools/·/report/(위 seoTools)는 건너뜁니다(2026-11-25). */
(function () {
  if (window.__TESSOL_FAQLD) return; window.__TESSOL_FAQLD = 1;
  var ID = 'tt-faq-ld';
  function clean(s) { return (s || '').replace(/[⁠​]/g, '').replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim(); }
  function run() {
    if (/^\/(tools|report)\//.test(location.pathname)) return;
    var old = document.getElementById(ID); if (old) old.parentNode.removeChild(old);
    var lds = document.querySelectorAll('script[type="application/ld+json"]');
    for (var i = 0; i < lds.length; i++) if (/"FAQPage"/.test(lds[i].textContent)) return;
    var seen = {}, items = [];
    Array.prototype.forEach.call(document.querySelectorAll('.faq-item'), function (li) {
      if (li.closest('header, footer, nav')) return;
      var q = li.querySelector('.faq-item__subject'), a = li.querySelector('.faq-item__answer-body') || li.querySelector('.faq-item__answer');
      var qt = clean(q && q.textContent), at = clean(a && a.textContent).replace(/^A\.\s*/, '');
      if (!qt || !at || seen[qt]) return; seen[qt] = 1;
      items.push({ '@type': 'Question', name: qt, acceptedAnswer: { '@type': 'Answer', text: at } });
    });
    if (!items.length) return;
    var sc = document.createElement('script'); sc.type = 'application/ld+json'; sc.id = ID;
    sc.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', '@id': location.origin + location.pathname + '#faq', url: location.origin + location.pathname, inLanguage: 'ko-KR', mainEntity: items });
    document.head.appendChild(sc);
  }
  function go() { try { run(); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  window.addEventListener('load', go);
  document.addEventListener('hah:content-swapped', function () { setTimeout(go, 50); });
})();
/* 작성·감수자 표기(E-E-A-T): 인사이트·뉴스 글 하단 작성·편집·감수 줄, 제품 상세 기술 감수 줄, FAQ·도구 감수 줄 + 구조화 데이터(Article author/editor, WebPage reviewedBy, Person). 배정 기준은 CMS 작성자(post_nickname) 입력과 같습니다(2026-11-25). */
(function () {
  if (window.__TESSOL_BYLINE) return; window.__TESSOL_BYLINE = 1;
  var O = 'https://www.tessol.com', PG = '/about/experts';
  var P = {
    jang: ['장지훈', '대표이사'], han: ['한승우', '영업본부 총괄이사'],
    kimI: ['김동신', '영업본부 계측기사업부', 'kim'], kimM: ['김동신', '마케팅팀 팀장', 'kim'],
    jung: ['정광호', '영업본부 계측기사업부 총괄'], lee: ['이종승', '영업본부 바이오메디컬사업부 총괄'],
    yang: ['양도현', '밸리데이션사업부 총괄'], seol: ['설대환', '교정사업부 교정1팀 팀장'], park: ['박소현', '마케팅팀 에디터'],
    hanD: ['한동엽', '교정사업부 교정2팀 팀장'], seoS: ['서상덕', '교정사업부 교정3팀 팀장'], jeon: ['전일남', '밸리데이션사업부 부팀장']
  };
  /* 작성·감수진 페이지에 아직 소개가 없는 사람은 링크 없이 이름만 표시(2026-11-29) */
  var NOL = { hanD: 1, seoS: 1, jeon: 1 };
  /* 작성자 카드(2026-12-20): 사진과 담당 분야. 사진은 본인 것만 올립니다. 담당 분야는 아래 CAT 배정 기준 그대로입니다. */
  var PH = { kim: '/uploads/editor/2026/12/1797773470_568f5480dc895f456483.jpg' };
  var FLD = { kim: '온도·습도 데이터로거와 환경 모니터링, 무선·IoT 계측 분야를 맡고 있습니다.' };
  var TT2 = { kim: '영업본부 계측기사업부 · 마케팅팀 팀장' };
  var CAT = {
    cases: { '제약·바이오': 'yang', '병원·의료': 'lee', '연구소·대학': 'kimI', '식품·농업': 'kimI', '물류·콜드체인': 'yang', '제조·전자·반도체': 'jung', '에너지·시설·건설': 'jung', '품질·교정': 'seol' },
    guide: { '온도·습도': 'kimI', '밸리데이션·데이터 무결성': 'yang', '교정·불확도': 'seol', '전기·전력': 'jung', '유량·압력·진동': 'jung', '무선·IoT·시간 동기': 'kimI' },
    regulation: { '의약품 GMP·GDP': 'yang', '백신·의료·연구기관': 'lee', '식품 위생·콜드체인': 'kimI', '표준·인증·안전 기준': 'seol' },
    'product-guide': { '데이터로거·환경 모니터링': 'kimI', '충격·운송 모니터링': 'kimI', '전기·전력 계측': 'jung', '교정기·표준기': 'seol', '유량계·리크 테스터': 'jung', '시간·주파수': 'jung', 'IoT·무선 통신': 'kimI', '수중·로보틱스': 'jung' }
  };
  var KW = [
    ['yang', /JRI|TMI|Nova ?SPY|노바스파이|MySirius|마이시리우스|Green Digital|VACQ|INON|HiTemp|(?<!네트워크 )매핑|밸리데이션|밸리데이터|적격성|(^|[^A-Za-z])[IOP]Q([^A-Za-z]|$)|멸균|데이터 무결성|Part 11|Annex 11|KGSP|열 ?침투|열분포/i],
    ['seol', /KOLAS|교정|불확도|TUR|소급성|표준기|17025/],
    ['lee', /Haier|하이얼|혈액|바이오메디컬|액체질소|LN2|바이오뱅크/i]
  ];
  /* 11-28 사용자 지시: Digi·NCD·Teltonika·TESSOL 자체 브랜드·Pendulum·Soil Scout 글은 무조건 정광호. 기존 글은 번호 목록, 새 글은 제목 또는 본문 주 브랜드로 판단 */
  var JIDS = ',10645,10625,5840,5828,5820,5810,5791,5785,5780,5757,5739,5726,5720,5716,5713,5712,5707,5702,5699,5696,5671,10736,10718,10666,10651,10622,10607,10605,5885,5876,5852,5851,5841,5839,5836,5834,5832,5825,5803,5802,5766,5745,5738,5735,5731,5642,10729,10677,10738,10720,10706,10678,10668,10660,5890,5875,5861,5860,5859,5854,5831,5826,5806,5797,5786,5775,5771,5763,5760,5752,5749,5747,5741,5724,5721,5705,5697,5690,5687,5686,5661,296,290,291,3219,3213,3210,3207,3204,3203,3201,3196,3195,3192,3188,3184,3182,3181,3176,3172,3169,3168,3166,3162,3160,3157,3153,3150,3143,3141,3139,3137,3121,3118,3114,3111,3106,3102,3097,3092,3091,3086,3080,3074,3071,3067,3057,3052,3051,3049,3046,3045,3042,3040,3038,3036,3035,3033,3026,3021,3020,3018,3013,3009,3008,2984,2979,2977,2976,2965,2964,2961,2960,';
  var JG = /\bDigi\b|\bDIGI\b|XBee|ConnectCore|XCTU|RealPort|DigiMesh|\bNCD\b|Teltonika|\bRUT\d|\bTRB\d|Pendulum|\bCNT-\d|Soil ?Scout|소일 ?스카우트|TSCM|TSGW|XBT[A-Z]/g;
  var JO = [/DICKSON|Dickson/g, /MadgeTech/gi, /JRI|Nova ?SPY|MySirius|TMI-|VACQ/g, /Fluke|FLUKE/g, /Haier/gi, /\bDENT\b/g, /Ralston/gi, /SoundWater/gi, /Additel/gi, /Sujing/gi, /Bodet/gi, /SpotSee|ShockWatch/gi, /\bMSR\b/g, /Baluntech/gi, /Hoytek/gi, /Zaxis/gi, /GW ?Instek/gi, /\bREED\b|Reed Instruments/g, /Ohm-?Labs/gi, /Leyro/gi, /NK Technologies/gi, /Quectel/gi, /MultiTech/gi, /Graphtec/gi];
  function jungBrand(id, title, text) {
    if (JIDS.indexOf(',' + id + ',') > -1) return 1;
    if (+id <= 10738) return 0;
    if (new RegExp(JG.source).test(title || '')) return 1;
    var gc = ((text || '').match(JG) || []).length, oc = 0;
    JO.forEach(function (r) { oc = Math.max(oc, ((text || '').match(r) || []).length); });
    return gc >= 3 && gc >= oc ? 1 : 0;
  }
  /* 12-26 사용자 지시: 글 번호별 작성자 예외(분류·키워드 규칙보다 우선) */
  var OVR = { '11115': 'kimM' };
  function insight(b, c, t) { for (var i = 0; i < KW.length; i++) if (KW[i][1].test(t || '')) return KW[i][0]; return (CAT[b] || {})[c] || 'kimI'; }
  function newsRev(t) {
    t = t || '';
    if (/KOLAS|인정|창간|협력|협약|MOU|파트너십|×|창립|ISO/.test(t)) return 'jang';
    if (/Haier|하이얼|바이오메디컬/i.test(t)) return 'lee';
    if (/JRI|TMI|INON|HiTemp|밸리데이터|밸리데이션|매핑/i.test(t)) return 'yang';
    if (/교정|표준기|Cypress/i.test(t)) return 'seol';
    if (/프로모션|사은품|전시|박람회|세미나|이벤트|영업/.test(t)) return 'han';
    return 'jung';
  }
  var TOOL = { 'dew-point-calculator': 'seol', 'tur-calculator': 'seol', 'temperature-mapping-sensor-calculator': 'yang', 'temperature-mapping-checklist': 'yang', 'temperature-regulation-checklist': 'yang', 'mkt-calculator': 'kimI' };
  function aid(k) { return P[k][2] || k; }
  function person(k) { var id = O + PG + '#' + aid(k), o = { '@type': 'Person', '@id': id, name: P[k][0], jobTitle: P[k][1], url: id, worksFor: { '@id': O + '/#organization' } }; if (PH[aid(k)]) o.image = O + PH[aid(k)]; return o; }
  function txt(e) { return e ? e.textContent.replace(/[⁠​]/g, '').replace(/\s+/g, ' ').trim() : ''; }
  function css() {
    if (document.getElementById('tt-by-css')) return;
    var s = document.createElement('style'); s.id = 'tt-by-css';
    s.textContent = '.tt-by{margin:72px 0 0;max-width:840px}.resources-main>.tt-by{max-width:none}.tt-by p{margin:0}.tt-by a{color:inherit}.tt-by-meta{font-size:inherit;color:inherit}'
      + '.tt-au{border-top:2px solid #0e1a24;border-bottom:1px solid #d6dce1;word-break:keep-all}'
      + '.tt-au__main{display:flex;gap:24px;align-items:center;padding:28px 0}'
      + '.tt-au__ph{flex:0 0 76px;width:76px;height:95px;display:block;overflow:hidden;background:#f4f6f8;line-height:0}'
      + '.tt-by .tt-au__ph img{display:block!important;width:100%!important;height:100%!important;max-width:none!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;object-fit:cover!important;object-position:50% 0!important;mix-blend-mode:multiply;opacity:1!important;visibility:visible!important;transform:none!important;transition:none!important}'
      + '.tt-au__bd{min-width:0}.tt-au__k{display:block;font-size:13px;font-weight:600;line-height:1.4;letter-spacing:.04em;color:#154670}'
      + '.tt-by .tt-au__nm{margin:4px 0 0;font-size:20px;font-weight:700;line-height:1.45;letter-spacing:-.01em;color:#0e1a24}.tt-au__nm a{text-decoration:none}.tt-au__nm a:hover{text-decoration:underline;text-underline-offset:4px}'
      + '.tt-au__nm span{display:inline-block;margin-left:12px;font-size:15px;font-weight:400;letter-spacing:0;color:#4a5560}'
      + '.tt-by .tt-au__ds{margin:8px 0 0;font-size:15px;line-height:1.65;color:#4a5560}'
      + '.tt-by a.tt-au__more{display:inline-block;margin-top:12px;font-size:14px;font-weight:600;line-height:1.4;color:#0e1a24;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px}'
      + '.tt-au__sub{display:flex;flex-wrap:wrap;gap:6px 40px;padding:16px 0;font-size:14px;line-height:1.7;color:#4a5560}.tt-au__main+.tt-au__sub{border-top:1px solid #d6dce1}'
      + '.tt-au__sub b{margin-right:10px;font-weight:600;color:#0e1a24}.tt-au__sub a{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px}'
      + '@media (max-width:599px){.tt-by{margin-top:56px}.tt-au__main{gap:16px;align-items:flex-start;padding:24px 0}.tt-au__ph{flex-basis:56px;width:56px;height:70px}.tt-by .tt-au__nm{font-size:18px}.tt-au__nm span{display:block;margin:2px 0 0;font-size:14px}.tt-by .tt-au__ds{font-size:14px}.tt-au__sub{display:block;padding:14px 0}}';
    document.head.appendChild(s);
  }
  function nm(k) { return NOL[k] ? P[k][0] : '<a href="' + PG + '#' + aid(k) + '">' + P[k][0] + '</a>'; }
  function line(role, k) { if (role === '게시') return '<p><b>게시</b>' + k + '</p>'; return '<p><b>' + role + '</b>' + nm(k) + ' ' + P[k][1] + '</p>'; }
  /* 작성자 카드: 작성 줄이 있으면 사진(있는 사람만)·이름·직책·담당 분야·소개 링크, 나머지(편집·감수·게시)는 아래 한 줄 */
  function card(rows) {
    var h = '', rest = rows, w = rows[0] && rows[0][0] === '작성' ? rows[0][1] : '';
    if (w) { var a = aid(w), ph = PH[a], t = TT2[a] || P[w][1]; rest = rows.slice(1);
      h = '<div class="tt-au__main">' + (ph ? '<a class="tt-au__ph" href="' + PG + '#' + a + '"><img src="' + ph + '" alt="' + P[w][0] + ' ' + P[w][1] + '" width="76" height="95" decoding="async"></a>' : '')
        + '<div class="tt-au__bd"><span class="tt-au__k">작성</span><p class="tt-au__nm">' + nm(w) + '<span>' + t + '</span></p>' + (FLD[a] ? '<p class="tt-au__ds">' + FLD[a] + '</p>' : '') + (NOL[w] ? '' : '<a class="tt-au__more" href="' + PG + '#' + a + '">작성·감수진 소개</a>') + '</div></div>'; }
    if (rest.length) h += '<div class="tt-au__sub">' + rest.map(function (r) { return line(r[0], r[1]); }).join('') + '</div>';
    return '<div class="tt-au">' + h + '</div>';
  }
  /* 교정·밸리데이션 게시판 FAQ: 밸 사이트 기본 스타일(둥근 흰 카드·들여쓰기·밑줄 링크)을 교정 사이트와 같은 가로줄형으로 맞춤(2026-11-29) */
  function fqcss() {
    if (document.getElementById('tt-fq-css')) return;
    var s = document.createElement('style'); s.id = 'tt-fq-css'; var X = '.editorjs-content .tessol-faq ', Y = '.editorjs-content ul.t-lc';
    /* '함께 볼 글' 둥근 카드도 가로줄 목록으로 */
    s.textContent = '.editorjs-content .tessol-faq{padding-bottom:0!important}' + Y + '{gap:0!important;grid-template-columns:1fr!important;border-top:1px solid #d6dce1}' + Y + '>li{border-radius:0!important}' + Y + ' a.t-card{border:0!important;border-bottom:1px solid #d6dce1!important;border-radius:0!important;background:none!important;box-shadow:none!important;padding:16px 0!important}' + Y + ' a.t-card .t-bd{padding:0!important}' + Y + '>li{margin:0!important}' + Y + ' a.t-card .t-th:empty,' + Y + ' a.t-card .t-ds:empty{display:none!important}';
    /* 밸 게시판 본문 블록을 교정 게시판과 같은 담백한 모양으로: 사진 테두리 안 빈 띠 제거, 제품 소개 회색 둥근 상자·잘림 제거, 견적 안내 남색 둥근 상자·TESSOL 글자 제거, 모바일 좌우 여백 3중 겹침 정리 */
    if (/^\/val\//.test(location.pathname)) { var V = '.val-story__content .editorjs-content--sections ';
      s.textContent += V + '.image-tool__image img{margin:0!important}'
        + V + '.tessol-callout{gap:32px!important;padding:28px 0!important;border:0!important;border-top:2px solid #0e1a24!important;border-bottom:1px solid #d6dce1!important;border-radius:0!important;background:none!important;color:#0e1a24!important;max-width:min(840px,100%)!important;box-shadow:none!important}'
        + V + '.tessol-callout::before,' + V + '.tessol-callout::after{content:none!important;display:none!important}'
        + V + '.tessol-callout .tessol-callout__text{color:#0e1a24!important;font-size:18px!important;font-weight:500!important;line-height:1.7!important;max-width:576px!important}'
        + V + 'a.tessol-callout__cta{background:#154670!important;color:#fff!important;border-radius:4px!important;box-shadow:none!important}'
        + V + '.tessol-mixed{gap:32px!important;grid-template-columns:200px minmax(0,1fr)!important;align-items:center!important;padding:28px 0!important;border-top:1px solid #d6dce1!important;max-width:min(840px,100%)!important}'
        + V + '.tessol-mixed__media{order:0!important;width:200px!important;height:200px!important;max-width:200px!important;aspect-ratio:auto!important;border-radius:0!important;background:#fff!important;overflow:hidden}'
        + V + '.tessol-mixed__media img{margin:0!important;width:100%!important;height:100%!important;object-fit:contain!important;aspect-ratio:auto!important;border-radius:0!important}'
        + V + '.tessol-mixed__title{margin:0 0 8px!important;font-size:20px!important;font-weight:700!important;line-height:1.4!important}'
        + V + '.tessol-mixed__text{margin:0 0 16px!important;color:#4a5560!important;font-size:16px!important;line-height:1.7!important}'
        + V + 'a.tessol-mixed__cta{border-radius:4px!important;box-shadow:none!important}'
        /* 11-29 사용자: 넓은 화면에서 가운데만 좁게(본문 724px) → 본문 약 960px, 과한 세로 여백 축소 */
        + '@media (min-width:1024px){section.val-page-body:has(.val-story){padding-top:72px!important}.val-page-body__inner:has(.val-story){max-width:1104px!important}'
        + '.val-story__head{margin-bottom:0!important}' + V.replace(/ $/, '') + '>.tessol-section:first-child>.container{padding-top:8px!important}'
        + V + '.tessol-section>.container{padding-left:0!important;padding-right:0!important}'
        + V + '.tessol-mixed,' + V + '.tessol-callout{max-width:100%!important}}'
        + '@media (min-width:768px){' + V + '.tessol-section+.tessol-section{margin-top:56px!important}' + V + '.ej-heading--e2{margin-top:88px!important;margin-bottom:0!important}' + V + '.tessol-section>.container>.ej-heading--e2:first-child{margin-top:0!important}'
        + V + '.image-tool{margin-top:48px!important}' + V + '.image-tool+p{margin-top:40px!important}}'
        + '@media (max-width:767px){section.val-page-body{padding-left:0!important;padding-right:0!important}.val-page-body__inner{padding-left:24px!important;padding-right:24px!important}' + V + '.tessol-section>.container{padding-left:0!important;padding-right:0!important}'
        + V + '.tessol-callout{display:block!important}' + V + '.tessol-callout .tessol-callout__text{margin:0 0 16px!important}'
        + V + '.tessol-mixed{grid-template-columns:minmax(0,1fr)!important;gap:16px!important}' + V + '.tessol-mixed__media{width:140px!important;height:140px!important;max-width:140px!important}' + V + '.tessol-mixed__title{font-size:17px!important}' + V + '.tessol-mixed__text{font-size:15px!important}}';
    }
    if (/^\/val\//.test(location.pathname)) s.textContent += X + 'ul.faq{margin:0!important;padding:0!important;list-style:none!important;border-top:2px solid #0e1a24!important}'
      + X + 'li.faq-item,' + X + 'li.faq-item:hover,' + X + 'li.faq-item:has(a.faq-title.active){margin:0!important;padding:0!important;list-style:none!important;border:0!important;border-bottom:1px solid #d6dce1!important;border-radius:0!important;background:none!important;box-shadow:none!important;transform:none!important}'
      + X + '.faq-item__inner{display:block!important;margin:0!important;padding:0!important}'
      + X + 'a.faq-title{display:block!important;margin:0!important;padding:22px 0 12px!important;color:#0e1a24!important;text-decoration:none!important;cursor:default!important;pointer-events:none}'
      + X + '.faq-item__question{margin:0!important;font-size:17px!important;font-weight:700!important;line-height:1.5!important;color:#0e1a24!important}'
      + X + '.faq-item__subject{text-decoration:none!important;color:inherit!important}'
      + X + '.faq-item__mark,' + X + '.faq-item__chevron{display:none!important}'
      + X + '.answer{display:block!important;height:auto!important;margin:0!important;padding:0 0 22px!important}'
      + X + '.faq-item__answer{margin:0!important;padding:0!important;font-size:16px!important;line-height:1.75!important;color:#1f2933!important}';
    document.head.appendChild(s);
  }
  /* 교정·밸 게시판 '함께 볼 글': 사이트 공통 카드(큰 사진·둥근 카드·제품 사진·&quot; 노출) 대신 작은 썸네일+제목·요약 가로줄 목록(2026-11-29) */
  function rlcss() {
    if (document.getElementById('tt-rl-css')) return;
    var s = document.createElement('style'); s.id = 'tt-rl-css';
    s.textContent = 'ul.tt-rl{display:block!important;list-style:none!important;margin:24px 0 0!important;padding:0!important;max-width:none!important;border-top:1px solid #d6dce1}'
      + 'ul.tt-rl>li{display:block!important;list-style:none!important;margin:0!important;padding:0!important;border-bottom:1px solid #d6dce1}ul.tt-rl>li:last-child{border-bottom:0!important}ul.tt-rl>li::before,ul.tt-rl>li::marker{content:none!important;display:none!important}'
      + 'a.tt-rc{display:flex!important;align-items:center!important;gap:24px!important;margin:0!important;padding:20px 0!important;color:inherit!important;text-decoration:none!important;border:0!important;background:none!important}'
      + '.tt-rc .tt-rc__th{flex:0 0 192px;aspect-ratio:3/2;overflow:hidden;background:#eef2f6}.tt-rc .tt-rc__th{display:block!important;margin:0!important;padding:0!important;line-height:0}.tt-rc .tt-rc__th img{display:block!important;width:100%!important;height:100%!important;max-width:none!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;object-fit:cover!important;aspect-ratio:auto!important}.tt-rc .tt-rc__th:empty{display:none}'
      + '.tt-rc .tt-rc__bd{min-width:0;display:flex;flex-direction:column;gap:6px}'
      + '.tt-rc .tt-rc__tt{font-size:17px;font-weight:700;line-height:1.45;letter-spacing:-.02em;color:#0e1a24;word-break:keep-all}'
      + '.tt-rc .tt-rc__ds{font-size:15px;line-height:1.65;color:#5a6672;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:keep-all}.tt-rc .tt-rc__ds:empty{display:none}'
      + 'a.tt-rc:hover .tt-rc__tt{text-decoration:underline;text-underline-offset:3px}'
      + '@media (max-width:599px){a.tt-rc{gap:16px!important;padding:18px 0!important;align-items:flex-start!important}.tt-rc .tt-rc__th{flex-basis:104px}.tt-rc .tt-rc__tt{font-size:16px}.tt-rc .tt-rc__ds{font-size:14px;line-height:1.6}}';
    document.head.appendChild(s);
  }
  function dec(t) { var a = document.createElement('textarea'); for (var i = 0; i < 3 && /&(quot|amp|#39|lt|gt|nbsp);/.test(t); i++) { a.innerHTML = t; t = a.value; } return t.replace(/\s+/g, ' ').trim(); }
  function relList(root, n) {
    /* 연결 글 요약 조회: 동시 2건, 화면에 가까워진 것만(2026-12-21 서버 부하 줄이기) */
  var qn = 0, qq = [];
  function qrun(f) { qq.push(f); qnext(); }
  window.__ttqrun = qrun;
  function qnext() { while (qn < 2 && qq.length) { qn++; qq.shift()(function () { qn--; qnext(); }); } }
  function near(el, go) { if (!('IntersectionObserver' in window)) return go(); var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); go(); } }, { rootMargin: '400px 0px' }); io.observe(el); }
  var RX = /^\/(?!\/)[^\s]*\/view\/\d+/, lists = root.querySelectorAll('ul:not(.tt-rl)'), hit = 0;
    Array.prototype.forEach.call(lists, function (ul) {
      var li = Array.prototype.filter.call(ul.children, function (x) { return x.tagName === 'LI'; });
      if (!li.length || !li.every(function (x) { var a = x.querySelectorAll('a'); return a.length === 1 && RX.test((a[0].getAttribute('href') || '').replace(/^https?:\/\/(www\.)?tessol\.com/, '')); })) return;
      hit = 1; rlcss(); ul.className = 'tt-rl'; ul.setAttribute('data-lc', '');
      li.forEach(function (x) {
        var a0 = x.querySelector('a'), href = a0.getAttribute('href'), tt = txt(a0.querySelector('.t-tt') || a0);
        x.className = ''; var a = document.createElement('a'); a.className = 'tt-rc'; a.href = href;
        a.innerHTML = '<span class="tt-rc__th"></span><span class="tt-rc__bd"><span class="tt-rc__tt"></span><span class="tt-rc__ds"></span></span>';
        a.querySelector('.tt-rc__tt').textContent = tt; x.innerHTML = ''; x.appendChild(a);
        var key = 'ttrc1:' + a.href.split('#')[0], c = window.__tlcG(key);
        function fill(c) { if (c.i) { var im = new Image(); im.alt = tt; im.decoding = 'async'; im.src = c.i; a.querySelector('.tt-rc__th').appendChild(im); } a.querySelector('.tt-rc__ds').textContent = c.d || ''; }
        if (c) return fill(c);
        near(a, function () { window.__tlcH(function () { qrun(function (done) {
          fetch(a.href.split('#')[0], { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (h) {
            var d = new DOMParser().parseFromString(h, 'text/html'), g = function (q) { var e = d.querySelector(q); return e ? (e.getAttribute('content') || '').trim() : ''; };
            c = { i: g('meta[property="og:image"]'), d: dec(g('meta[property="og:description"]') || g('meta[name="description"]')) };
            window.__tlcS(key, c); fill(c); done();
          }).catch(done);
        }); }); });
      });
    });
    if (!hit && (n || 0) < 12) setTimeout(function () { relList(root, (n || 0) + 1); }, 400);
  }
  var WHO = { '한동엽': 'hanD', '서상덕': 'seoS', '전일남': 'jeon', '설대환': 'seol', '양도현': 'yang', '박소현': 'park', '장지훈': 'jang', '한승우': 'han', '김동신': 'kimM', '정광호': 'jung', '이종승': 'lee' };
  /* 교정·밸 게시판 글: 본문 끝 '작성 … · 편집 … · 게시 …' 문단을 작성·편집·감수 상자로 바꿔 표시(2026-11-29) */
  function board(path) {
    var root = document.querySelector('.editorjs-content--sections') || document.querySelector('.editorjs-content'); if (!root) return 0;
    var ps = root.querySelectorAll('p'), ap = null, mm;
    for (var i = ps.length - 1; i >= 0; i--) { if (/^작성\s/.test(txt(ps[i]))) { ap = ps[i]; break; } }
    relList(root);
    var rk = /^\/cal\//.test(path) ? 'seol' : 'yang', k = '', ed = 'park', dt = '';
    if (ap) {
      var t = txt(ap);
      if ((mm = t.match(/작성\s+(\S+)/))) k = WHO[mm[1]] || '';
      if ((mm = t.match(/편집\s+(\S+)/))) ed = WHO[mm[1]] || 'park';
      if ((mm = t.match(/게시\s+([0-9]{4}년\s*[0-9]{1,2}월\s*[0-9]{1,2}일)/))) dt = mm[1];
    }
    var rows = []; if (k) rows.push(['작성', k]); rows.push(['편집', ed]); if (rk !== k) rows.push(['감수', rk]); if (dt) rows.push(['게시', dt]);
    put(null); css();
    var d = document.createElement('div'); d.className = 'tt-by'; d.innerHTML = card(rows);
    if (ap) { ap.parentNode.insertBefore(d, ap); ap.style.display = 'none'; }
    else { var cs = root.querySelectorAll(':scope > .tessol-section > .container'); (cs.length ? cs[cs.length - 1] : root).appendChild(d); }
    if (k) { meta(k); ldPatch(function (o) { if (!/Article/.test(o['@type'])) return 0; o.author = person(k); o.editor = person(ed); return 1; }); }
    page([rk]); return 1;
  }
  function put(after, rows, inside) {
    var old = document.querySelectorAll('.tt-by'); for (var i = 0; i < old.length; i++) old[i].parentNode.removeChild(old[i]);
    if (!after) return; css();
    var d = document.createElement('div'); d.className = 'tt-by'; if (inside) { var cs = after.querySelectorAll(':scope > .tessol-section > .container'); if (cs.length) after = cs[cs.length - 1]; } d.innerHTML = card(rows);
    if (inside) after.appendChild(d); else after.parentNode.insertBefore(d, after.nextSibling);
  }
  function ldPatch(fn) {
    var lds = document.querySelectorAll('script[type="application/ld+json"]');
    for (var i = 0; i < lds.length; i++) {
      try { var j = JSON.parse(lds[i].textContent), g = j['@graph'] || [j], hit = 0;
        g.forEach(function (o) { if (fn(o)) hit = 1; });
        if (hit) lds[i].textContent = JSON.stringify(j); } catch (e) {}
    }
  }
  function addLd(id, o) { var x = document.getElementById(id); if (x) x.parentNode.removeChild(x); var s = document.createElement('script'); s.type = 'application/ld+json'; s.id = id; s.textContent = JSON.stringify(o); document.head.appendChild(s); }
  function page(rev) {
    var u = O + location.pathname;
    addLd('tt-by-ld', { '@context': 'https://schema.org', '@type': 'WebPage', '@id': u + '#webpage', url: u, inLanguage: 'ko-KR', reviewedBy: rev.map(person), publisher: { '@id': O + '/#organization' } });
  }
  function run() {
    var path = location.pathname.replace(/\/+$/, ''), m;
    if (path === PG) { team(); return; }
    var body = document.querySelector('.news-post__body');
    if (body && (m = path.match(/^\/insight\/([^\/]+)\/view\/\d+/))) {
      var pid = path.split('/').pop(), ttl = txt(document.querySelector('.news-post__title')), bt = txt(body.querySelector('.editorjs-content'));
      var k = OVR[pid] || (jungBrand(pid, ttl, bt) ? 'jung' : insight(m[1], txt(document.querySelector('.news-post__cat')), ttl));
      var rows = [['작성', k], ['편집', 'park']]; if (m[1] === 'cases') rows.push(['감수', 'han']); put(body.querySelector('.editorjs-content') || body, rows, true); meta(k); if (m[1] === 'cases') page(['han']);
      ldPatch(function (o) { if (!/Article/.test(o['@type'])) return 0; o.author = person(k); o.editor = person('park'); return 1; });
      return;
    }
    if (body && /^\/about\/news\/view\/\d+/.test(path)) {
      var nt = txt(document.querySelector('.news-post__title')), r = newsRev(nt), wa = 'kimM';
      if (jungBrand(path.split('/').pop(), nt, txt(body.querySelector('.editorjs-content')))) { wa = 'jung'; if (r === 'jung') r = 'han'; }
      put(body.querySelector('.editorjs-content') || body, [['작성', wa], ['감수', r]], true); meta(wa);
      ldPatch(function (o) { if (!/Article/.test(o['@type'])) return 0; o.author = person(wa); return 1; });
      page([r]); return;
    }
    var pv = document.querySelector('.page-product-view .pview-info__body');
    if (pv && /^\/products\//.test(path)) {
      var br = '', cats = path.split('/');
      ldPatch(function (o) { if (o['@type'] === 'Product' && o.brand) br = o.brand.name || ''; return 0; });
      var who = /haier/i.test(br) || cats[2] === 'biomedical' ? 'lee' : /JRI|TMI/i.test(br) || /validator/.test(path) ? 'yang' : cats[2] === 'calibration' ? 'seol' : 'jung';
      put(pv.querySelector('.editorjs-content') || pv, [['기술 감수', who]], true); page([who]); return;
    }
    /* 통합 자료실: 글마다 상세 화면이 없고 목록에서 바로 내려받는 구조라, 목록 아래에 등록 담당 한 줄(2026-12-20) */
    var rm = path === '/support/resources' && document.querySelector('.resources-main');
    if (rm) { put(rm.lastElementChild || rm, [['자료 등록', 'park']], false); return; }
    var tk = /^\/tools\//.test(path) && TOOL[path.split('/').pop()];
    if (tk) { put(document.querySelector('.editorjs-content'), [['감수', tk]], true); return; }
    if (/^\/(cal|val)\/[^\/]+\/view\/\d+/.test(path)) { fqcss(); if (board(path)) return; }
    var fq = document.querySelector('.faq-item');
    var fk = /^\/cal\//.test(path) ? 'seol' : /^\/val\//.test(path) ? 'yang' : /^\/support\/faq/.test(path) ? 'han' : '';
    if (fq && fk) { var all = document.querySelectorAll('.faq-item'), last = all[all.length - 1].parentNode; put(last, [['감수', fk]], false); page([fk]); return; }
    put(null);
  }
  function team() {
    var hs = document.querySelectorAll('.editorjs-content h1, .editorjs-content h2, .editorjs-content h3'), seen = {}, list = [];
    if (hs.length && !document.querySelector('h1')) { var t = hs[0], h1 = document.createElement('h1'); h1.className = t.className; h1.innerHTML = t.innerHTML; t.parentNode.replaceChild(h1, t); }
    ['jang', 'han', 'kimI', 'jung', 'lee', 'yang', 'seol', 'park'].forEach(function (k) {
      var nm = P[k][0], id = aid(k); if (seen[id]) return; seen[id] = 1;
      Array.prototype.forEach.call(document.querySelectorAll('.editorjs-content h2, .editorjs-content h3'), function (h) { if (txt(h).indexOf(nm) === 0) h.id = id; });
      var o = person(k); if (k === 'kimI') o.jobTitle = ['영업본부 계측기사업부', '마케팅팀 팀장']; list.push(o);
    });
    addLd('tt-by-ld', { '@context': 'https://schema.org', '@type': 'AboutPage', '@id': O + PG + '#webpage', url: O + PG, name: '작성·감수진', inLanguage: 'ko-KR', publisher: { '@id': O + '/#organization' }, mainEntity: { '@type': 'ItemList', itemListElement: list.map(function (o, i) { return { '@type': 'ListItem', position: i + 1, item: o }; }) } });
    if (location.hash) { var el = document.getElementById(location.hash.slice(1)); if (el) setTimeout(function () { el.scrollIntoView(); }, 100); }
  }
  function meta(k) {
    var mm = document.querySelector('.news-post__meta'); if (!mm || mm.querySelector('.tt-by-meta')) return;
    var s = document.createElement('p'); s.className = 'news-post__date tt-by-meta'; s.textContent = P[k][0] + ' ' + P[k][1]; mm.appendChild(s);
  }
  function go() { try { run(); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  document.addEventListener('hah:content-swapped', function () { setTimeout(go, 60); });
})();
/* 제품 찾기: 본문에 [[TESSOL-TOOL:finder]]가 있으면 tessol-finder.min.js를 같은 경로에서 불러옵니다(2026-11-25). */
(function () { var c = document.currentScript, src = c && c.src, n = 0, done = false; if (!src) return; function go() { if (done) return; if (document.body && document.body.textContent.indexOf('[[TESSOL-TOOL:finder') >= 0) { done = true; /* 12-06: jsDelivr 50MB 초과로 새 커밋 파일이 403 나는 일이 있어 확인된 커밋에 고정 */var u = 'https://gcore.jsdelivr.net/gh/ehdtlsdlek320-dot/tessol-tools@d49cbb9b15c69c507cd00ce6939532bfc9ea2f58/tessol-finder.min.js', H = ['', 'fastly.', 'gcore.'], t = 0; (function ld() { var s = document.createElement('script'); s.src = t ? u.replace('//cdn.jsdelivr.net/', '//' + H[t] + 'jsdelivr.net/') : u; s.onerror = function () { if (++t < H.length) setTimeout(ld, 400); }; document.body.appendChild(s); })(); } else if (++n < 3) setTimeout(go, 500); } go(); document.addEventListener('DOMContentLoaded', go); window.addEventListener('load', go); window.addEventListener('pageshow', go); document.addEventListener('hah:content-swapped', function () { if (!done) { n = 0; go(); } }); })();
;(function(){/* 12-06: 솔루션 메뉴는 제스뮤 B21이 관리자 메뉴 직접 추가로 회신돼 원복 스위치(__TESSOL_ZR)와 무관하게 켬. 12-06 패널 디자인 개편(산업 현장 사진) */if(window.__TESSOL_PFNAV)return;window.__TESSOL_PFNAV='3';
var U='/guide/product-finder',L='솔루션',LT='산업별 솔루션';
var IND=[['pharma','제약·바이오','GMP 제조소, GDP 물류, 바이오 연구'],['hospital','병원·혈액원·검사실','백신·약품·검체·혈액 보관'],['food','식품·콜드체인 물류','HACCP 제조, 냉장·냉동 창고, 냉장 차량'],['electronics','반도체·전자·제조','생산, 품질, 연구개발'],['lab','교정·시험소','KOLAS 교정기관, 사내 표준실'],['power','전력·설비 유지보수','전기 안전, 공장 설비, 빌딩 전기'],['process','공정·플랜트 계장','석유화학, 발전, 수처리'],['building','건물·시설 관리','HVAC, 실내 환경, 에너지'],['iot','스마트팩토리·원격 모니터링','무선 센서, 원격 제어, 산업 통신'],['marine','해양·수중','수중 점검, 해양 장비 개발, 수자원'],['research','대학·연구소','실험실, 시험 연구, 현장 조사']];
var NM={pharma:'제약·바이오 현장',hospital:'병원·검사실',food:'식품 콜드체인 창고',electronics:'반도체·전자 제조 라인',lab:'교정·시험소',power:'전력 설비 점검',process:'공정 플랜트',building:'건물 설비',iot:'스마트팩토리',marine:'해양·수중 현장',research:'대학·연구소 실험실'};
function base(){return window.__TT_PFBASE||'https://gcore.jsdelivr.net/gh/ehdtlsdlek320-dot/tessol-tools@dfd9e3954e1192f58c3a51d6b92a39d2397831c7/finder/'}
function css(){if(document.getElementById('tt-pfnav-css'))return;var s=document.createElement('style');s.id='tt-pfnav-css';
var M='.mega--ind ',I='.mega.mega--ind .mega__inner.tt-pfin';
s.textContent='.tt-pf1>.menu__link{text-decoration:none}'
+I+'{display:block!important;background:#fff!important;padding:34px 40px 38px!important;height:auto!important;min-height:0!important;max-height:none!important;word-break:keep-all;text-align:left}'
+M+'.tt-pfh{display:flex;align-items:baseline;justify-content:space-between;margin:0 0 22px}'
+M+'.tt-pfh p{margin:0;font-size:19px;font-weight:700;color:#131313;letter-spacing:-.01em}'
+M+'a.tt-pfall{font-size:14px;font-weight:600;color:#154670;text-decoration:none}'+M+'a.tt-pfall:hover{text-decoration:underline;text-underline-offset:4px}'
+M+'.tt-pfg{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));column-gap:16px;row-gap:16px}'
+M+'.tt-pfg li{margin:0;padding:0;list-style:none;min-width:0}'+M+'.tt-pfg li::before{content:none}'
+M+'.tt-pfi{position:relative;overflow:hidden;height:252px;background:#eef2f6}'
+M+'.tt-pfi .tt-pfp{position:absolute;left:0;right:0;top:0;height:204px;overflow:hidden;background:#dfe5ea}'
+M+'.tt-pfi img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .32s cubic-bezier(.2,.7,.2,1)}'
+M+'.tt-pfi .tt-pft{position:absolute;left:0;right:0;bottom:0;background:#eef2f6;transition:background-color .2s ease}'
+M+'.tt-pfi .tt-pft>a{display:flex;align-items:center;min-height:48px;box-sizing:border-box;padding:6px 14px;color:#131313;text-decoration:none;font-size:15px;font-weight:700;line-height:1.3;letter-spacing:-.03em;word-break:keep-all;white-space:normal!important}'
+M+'.tt-pfi .tt-pfu{display:grid;grid-template-rows:0fr;visibility:hidden;transition:grid-template-rows .28s cubic-bezier(.2,.7,.2,1),visibility 0s .28s}'
+M+'.tt-pfi .tt-pfu>div{overflow:hidden;min-height:0}'
+M+'.tt-pfi .tt-pfu a{display:block;margin:0 14px;padding:5px 0;border-top:1px solid rgba(255,255,255,.22);color:#fff;font-size:14px;line-height:1.4;letter-spacing:-.02em;text-decoration:none;white-space:nowrap}'
+M+'.tt-pfi .tt-pfu a:last-child{margin-bottom:8px}'
+M+'.tt-pfi .tt-pfu a:hover{text-decoration:underline;text-underline-offset:4px}'
+M+'.tt-pfi:hover .tt-pft,.mega--ind .tt-pfi:focus-within .tt-pft{background:#154670}'
+M+'.tt-pfi:hover .tt-pft>a,.mega--ind .tt-pfi:focus-within .tt-pft>a{color:#fff}'
+M+'.tt-pfi:hover .tt-pfu,.mega--ind .tt-pfi:focus-within .tt-pfu{grid-template-rows:1fr;visibility:visible;transition-delay:0s}'
+M+'.tt-pfi:hover img,.mega--ind .tt-pfi:focus-within img{transform:translateY(-34px)}'
+M+'.tt-pfi.tt-cur .tt-pft{box-shadow:inset 0 3px 0 #154670}'
+M+'.tt-pfi a:focus-visible{outline:2px solid #fff;outline-offset:-3px}'
+M+'a.tt-pfx{display:flex;flex-direction:column;justify-content:flex-end;height:252px;box-sizing:border-box;padding:16px 14px;background:#154670;color:#fff;text-decoration:none}'
+M+'a.tt-pfx span{color:#dbe5ee!important;font-size:14px;word-break:keep-all}'
+M+'a.tt-pfx b{margin-top:4px;font-size:16px;font-weight:700;color:#fff!important}'
+M+'a.tt-pfx:hover b{text-decoration:underline;text-underline-offset:4px}'+'@media (max-width:1079px){'+M+'.tt-pfg{grid-template-columns:repeat(4,minmax(0,1fr))}}';
document.head.appendChild(s)}
function q(id){return U+'#'+id}
var UC={pharma:[['storage','보관 온습도 기록'],['mapping','온도 매핑'],['sterile','멸균 밸리데이션'],['ship','의약품 운송 기록']],hospital:[['vaccine','백신 냉장고 감시'],['equip','약품·혈액 보관 장비'],['lab','검사실 장비'],['ship','검체 운송 기록']],food:[['warehouse','냉장·냉동 창고'],['truck','냉장 차량·운송'],['process','살균·가열 공정'],['spot','식품 온도 확인']],electronics:[['reflow','리플로우 온도'],['bench','회로 시험·개발'],['safety','전기 안전시험'],['transport','운송 충격 기록']],lab:[['temp','온도 교정'],['pressure','압력 교정'],['humidity','습도·노점 교정'],['elec','전기 교정']],power:[['insul','절연·접지 점검'],['pq','전력 품질 분석'],['thermal','열화상 점검'],['rotating','모터 진동·정렬']],process:[['loop','4~20 mA 루프 점검'],['pressure','압력 계기 교정'],['flow','배관 유량·열량'],['ex','방폭 지역 측정']],building:[['iaq','실내 공기질'],['hvac','공조 풍량·차압'],['energy','전력 사용량 계량'],['clock','건물 표준 시계']],iot:[['sensor','무선 센서 수집'],['gateway','클라우드 전송'],['relay','설비 원격 제어'],['network','LTE·무선 통신망']],marine:[['rov','수중 원격 점검'],['parts','수중 로봇 부품'],['water','수위·수질 기록']],research:[['daq','실험 데이터 수집'],['sample','시료 초저온 보관'],['bio','세포·미생물 장비'],['env','기상·환경 기록']]};
function panel(){var it=IND.map(function(x){return '<li><div class="tt-pfi" data-id="'+x[0]+'"><a class="tt-pfp" href="'+q(x[0])+'" tabindex="-1" aria-hidden="true"><img data-src="menu/'+x[0]+'.webp" alt="'+NM[x[0]]+'" width="760" height="507" decoding="async"></a><div class="tt-pft"><a href="'+q(x[0])+'">'+x[1]+'</a><div class="tt-pfu"><div>'+UC[x[0]].map(function(u){return '<a href="'+q(x[0]+'.'+u[0])+'">'+u[1]+'</a>'}).join('')+'</div></div></div></div></li>'}).join('')+'<li><a class="tt-pfx" href="'+U+'"><span>여러 분야에 걸쳐 있다면</span><b>전체 분야 보기 →</b></a></li>';
return '<div class="mega mega--products mega--ind" hidden aria-hidden="true" inert><div class="container mega__inner tt-pfin">'
+'<div class="tt-pfh"><p>'+LT+'</p></div><ul class="tt-pfg" role="list">'+it+'</ul></div></div>'}
function show(){}
function load(m){if(m.__ttl)return;m.__ttl=1;var b=base();m.querySelectorAll('img[data-src]').forEach(function(i){i.src=b+i.getAttribute('data-src')})}
function curId(){if(location.pathname!==U)return '';var g=(location.hash.match(/^#([a-z0-9.-]+)/i)||location.search.match(/[?&]q=([^&]*)/)||[])[1];return g?decodeURIComponent(g).split('.')[0]:''}
function cur(m){var ind=curId();m.querySelectorAll('.tt-pfi').forEach(function(a){var on=!!ind&&a.getAttribute('data-id')===ind;a.classList.toggle('tt-cur',on);var t=a.querySelector('.tt-pft>a');if(on)t.setAttribute('aria-current','page');else t.removeAttribute('aria-current')});}
function hide(o){o.classList.remove('is-open');var om=o.querySelector(':scope>.mega');if(om){om.hidden=true;om.setAttribute('aria-hidden','true');om.setAttribute('inert','')}var b=o.querySelector(':scope>.menu__link');if(b)b.setAttribute('aria-expanded','false')}
function bind(it){var m=it.querySelector('.mega--ind'),tm;
function open(){clearTimeout(tm);load(m);cur(m);it.parentNode.querySelectorAll(':scope>.menu__item.is-open').forEach(function(o){if(o!==it)hide(o)});
it.classList.add('is-open');m.hidden=false;m.setAttribute('aria-hidden','false');m.removeAttribute('inert');it.querySelector('.menu__link').setAttribute('aria-expanded','true')}
function close(){clearTimeout(tm);tm=setTimeout(function(){hide(it)},120)}
it.addEventListener('mouseenter',open);it.addEventListener('mouseleave',close);it.addEventListener('focusin',open);it.addEventListener('focusout',function(e){if(!it.contains(e.relatedTarget))close()});
it.addEventListener('keydown',function(e){if(e.key==='Escape'){hide(it);it.querySelector('.menu__link').focus()}});
it.parentNode.querySelectorAll(':scope>.menu__item').forEach(function(o){if(o!==it)o.addEventListener('mouseenter',function(){clearTimeout(tm);hide(it)})})}
function native(){var a=document.querySelector('nav.menu .menu__item.has-mega:not(.tt-pf1) .mega a.mega__item[href^="'+U+'"]');return a?a.closest('.menu__item'):null}
function enhance(it){var m=it.querySelector(':scope>.mega');if(!m||m.classList.contains('mega--ind'))return;m.classList.add('mega--ind');var tmp=document.createElement('div');tmp.innerHTML=panel();var inner=tmp.querySelector('.mega__inner');var old=m.querySelector('.mega__inner');if(old)old.parentNode.replaceChild(inner,old);else m.appendChild(inner);it.classList.add('tt-pfn');
var b=it.querySelector(':scope>.menu__link');if(b&&b.tagName==='BUTTON'){b.addEventListener('click',function(e){if(e.detail>0&&matchMedia('(hover:hover)').matches)location.href=U})}
var go=function(){load(m);cur(m)};it.addEventListener('mouseenter',go);it.addEventListener('focusin',go)}
function has88(nav){return [].some.call(nav.querySelectorAll('.menu__item:not(.tt-pf1)>.menu__link'),function(a){return a.textContent.trim()===L})}
function dedupe(){document.querySelectorAll('nav.menu').forEach(function(nav){var xs=[].filter.call(nav.querySelectorAll('.menu__item>.menu__link'),function(a){return a.textContent.trim()===L}).map(function(a){return a.parentNode});if(xs.length<2)return;var keep=xs.filter(function(x){return !x.classList.contains('tt-pf1')})[0]||xs[0];xs.forEach(function(x){if(x!==keep)x.parentNode.removeChild(x)})})}
function run(){css();dedupe();var nv=native();
if(nv){document.querySelectorAll('nav.menu').forEach(function(nav){nav.querySelectorAll('.menu__item.has-mega:not(.tt-pf1)').forEach(function(x){if(x.querySelector('.mega a.mega__item[href^="'+U+'"]'))enhance(x)})})}
else document.querySelectorAll('nav.menu').forEach(function(nav){var pm=nav.querySelector('.menu__item[data-mega="products"]');if(!pm||nav.querySelector('.tt-pf1')||has88(nav))return;var it=document.createElement('div');it.className='menu__item has-mega tt-pf1';it.setAttribute('data-mega','ind');it.innerHTML='<a class="menu__link" href="'+U+'" aria-haspopup="true" aria-expanded="false">'+L+'</a>'+panel();if(location.pathname===U)it.classList.add('is-active');pm.parentNode.insertBefore(it,pm.nextSibling);bind(it)});
var mp=document.querySelector('.web-mobile-drawer__depth2-panel[data-depth1-panel="0"]');
if(!nv&&mp&&!mp.querySelector('.tt-pfnav-m')&&mp.querySelector('a[href^="/products/"]')){var d=document.createElement('div');d.className='web-mobile-drawer__depth2-item has-depth3 tt-pfnav-m';d.innerHTML='<div class="web-mobile-drawer__depth2-toggle"><a href="'+U+'">'+LT+'</a><button type="button" class="web-mobile-drawer__chevron" aria-label="'+LT+' 하위 분류" aria-expanded="false"></button></div><ul class="web-mobile-drawer__depth3" hidden>'+IND.map(function(x){return '<li><a href="'+q(x[0])+'">'+x[1]+'</a></li>'}).join('')+'</ul>';mp.insertBefore(d,mp.firstChild);
var bt=d.querySelector('button'),ul=d.querySelector('ul');bt.addEventListener('click',function(e){e.preventDefault();e.stopImmediatePropagation();var o=ul.hidden;ul.hidden=!o;bt.setAttribute('aria-expanded',o?'true':'false');d.classList.toggle('is-open',o)})}
document.querySelectorAll('.site-footer__col-title').forEach(function(t){if(t.textContent.trim()!=='제품정보')return;var ul=t.parentElement.querySelector('.site-footer__links');if(!ul||ul.querySelector('a[href="'+U+'"]'))return;var l=document.createElement('li');l.innerHTML='<a href="'+U+'">'+LT+'</a>';ul.appendChild(l)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
document.addEventListener('hah:content-swapped',run);
/* 12-08: 다른 스크립트(옛 판)가 늦게 솔루션 메뉴를 또 넣어도 한 번만 남도록 정리 */
try{document.querySelectorAll('nav.menu').forEach(function(n){var mo=new MutationObserver(dedupe);mo.observe(n,{childList:true});setTimeout(function(){mo.disconnect()},15000)})}catch(e){}
setTimeout(dedupe,1500);setTimeout(dedupe,4000)})();

// 교정 마이크로 사이트 페이지 빌더 본문 폭(밸리데이션과 같은 1320px) 맞춤
;(function(){if(window.__TESSOL_MICRO)return;window.__TESSOL_MICRO="5";
var B=".page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body",R="html.t-mr "+B,S=R+" .editorjs-content--sections>.tessol-section>.container";
var css=".page-cal-inner .page-builder-view__body .container{max-width:1320px;margin-left:auto;margin-right:auto}"
+S+"{max-width:984px!important;margin-inline:auto;word-break:keep-all;overflow-wrap:break-word}"
+S+">:is(p,h2,h3,h4,ul,ol,table,blockquote,figure,.tessol-faq,.tessol-callout,.faq-title){max-width:840px!important;margin-left:auto!important;margin-right:auto!important;box-sizing:border-box}"
+S+">p{font-size:1.1875rem;line-height:1.8;letter-spacing:-.01em;color:#2c3844;margin-top:0;margin-bottom:0;text-wrap:pretty}"
+S+">:is(p,ul,ol,table)+:is(p,ul,ol,table){margin-top:1.375rem}"
+S+">h2{font-size:2.125rem;line-height:1.3;letter-spacing:-.035em;margin-top:6rem!important;margin-bottom:1.5rem!important;text-wrap:balance}"
+S+">h2:first-child{margin-top:0!important}"
+S+">h3{font-size:1.4375rem;line-height:1.4;margin-top:2.75rem!important;margin-bottom:1rem!important}"
+S+">:is(ul,ol) li{font-size:1.1875rem;line-height:1.7;color:#2c3844}"
+S+">table{width:100%!important;min-width:0!important;table-layout:fixed;margin-top:1.75rem!important;font-size:1.0625rem}"
+R+" .editorjs-content--sections>.tessol-section+.tessol-section>.container{padding-top:4.5rem}"
+R+" .editorjs-content--sections>.tessol-section:first-child>.container{padding-top:4rem}"
+R+" .editorjs-content--sections>.tessol-section:last-of-type>.container{padding-bottom:6rem}"
+".page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .tessol-faq :is(.faq-wrap,.faq){list-style:none!important;margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important}.page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .tessol-faq .faq{border-top:2px solid #0E1A24!important}.page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .tessol-faq .faq-item{list-style:none!important;background:none!important;border:0!important;border-bottom:1px solid #d6dce1!important;border-radius:0!important;box-shadow:none!important;padding:0!important;margin:0!important;outline:0!important}.page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .tessol-faq .faq-item::before,.page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .tessol-faq .faq-item::marker{content:none!important;display:none!important}.page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .tessol-faq .faq-item__inner{padding:0!important;margin:0!important;background:none!important;border:0!important}.page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .tessol-faq .faq-title{display:flex!important;align-items:flex-start;justify-content:space-between;gap:1.5rem;padding:1.375rem 0!important;margin:0!important;background:none!important;border:0!important;text-decoration:none!important;color:#0E1A24!important;cursor:pointer}.page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .tessol-faq .faq-title:focus-visible{outline:2px solid #0E1A24;outline-offset:2px}.page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .tessol-faq .faq-item__question{display:flex!important;gap:.625rem;margin:0!important;padding:0!important;font-size:1.1875rem!important;font-weight:700!important;line-height:1.5!important;color:#0E1A24!important;background:none!important;text-decoration:none!important}.page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .tessol-faq :is(.faq-item__subject,.faq-item__question span){background:none!important;text-decoration:none!important;border:0!important;color:inherit!important;padding:0!important}.page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .tessol-faq .faq-item__mark{flex:none;font-weight:800;color:#0E1A24}.page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .tessol-faq .faq-item__mark--a{color:#7a8590!important;font-weight:700}.page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .tessol-faq .faq-item__chevron{flex:none;width:1.5rem;height:1.5rem;display:flex!important;align-items:center;justify-content:center;margin-top:.1rem;position:relative}.page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .tessol-faq .faq-item__chevron img{display:none!important}.page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .tessol-faq .faq-item__chevron::before,.page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .tessol-faq .faq-item__chevron::after{content:\"\";position:absolute;left:50%;top:50%;width:14px;height:2px;margin:-1px 0 0 -7px;background:#0E1A24;transition:transform .2s}.page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .tessol-faq .faq-item__chevron::after{transform:rotate(90deg)!important}.page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .tessol-faq .faq-title.active .faq-item__chevron::after{transform:scaleX(1)!important}.page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .tessol-faq .answer{display:none!important;padding:0 0 1.5rem!important;margin:0!important;background:none!important;border:0!important}.page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .tessol-faq .faq-title.active+.answer{display:block!important}.page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .tessol-faq .faq-item__answer{display:flex!important;gap:.625rem;margin:0!important;padding:0 2.5rem 0 0!important;font-size:1.0625rem!important;line-height:1.75!important;color:#2c3844!important;background:none!important}@media (max-width:767px){.page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .tessol-faq .faq-item__question{font-size:1.0625rem!important}.page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .tessol-faq .faq-item__answer{font-size:1rem!important;padding-right:0!important}}"+".page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .tessol-faq .faq-item__chevron{transform:none!important;rotate:none!important}.page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .tessol-faq .faq-title{padding-right:.25rem!important}"+"html.t-mr :is(.val-page-hero__title,.cal-page-hero__title){font-size:clamp(1.75rem,1.1rem + 1.5vw,2.5rem)!important;line-height:1.3!important;letter-spacing:-.03em;word-break:keep-all;text-wrap:balance}html.t-mr .val-page-hero__title{max-width:52.5rem;margin-left:auto!important;margin-right:auto!important}html.t-mr .val-crumb__btn.t-mcur{cursor:default}@media (max-width:767px){html.t-mr .val-crumbbar .t-mlast{display:none!important}}html.t-mr .val-crumbbar a.val-crumb__btn{text-decoration:none;color:inherit}"+".t-mtoc{display:none}"
+"@media (min-width:1200px){html.t-mr.t-mr-toc "+B+"{display:grid;grid-template-columns:15rem minmax(0,61.5rem);column-gap:3rem;justify-content:center;max-width:83rem;margin-inline:auto}"
+"html.t-mr.t-mr-toc "+B+">:not(.t-mtoc){grid-column:2;min-width:0}"
+"html.t-mr.t-mr-toc "+B+" .editorjs-content--sections>.tessol-section>.container{padding-left:0;padding-right:0}"
+".t-mtoc{display:block;grid-column:1;grid-row:1 / span 9;align-self:start;position:sticky;top:110px;max-height:calc(100vh - 140px);overflow:auto;margin-top:4rem;font-size:.9375rem;line-height:1.5}"
+".t-mtoc .t-mtoc__t{margin:0 0 .75rem;padding:0 0 .75rem;border-bottom:2px solid #0E1A24;font-size:1rem;font-weight:800;color:#0E1A24}"
+".t-mtoc ol{list-style:none;margin:0;padding:0}.t-mtoc li{list-style:none;margin:0;padding:0}.t-mtoc li::before,.t-mtoc li::marker{content:none;display:none}"
+".t-mtoc a{display:block;word-break:keep-all;text-wrap:pretty;padding:.5rem 0 .5rem .875rem;border-left:3px solid #dfe4e8;color:#4a5560;font-weight:500;text-decoration:none}"
+".t-mtoc a:hover{color:#0E1A24}.t-mtoc a[aria-current]{border-left-color:#0E1A24;color:#0E1A24;font-weight:700}}"
+"@media (max-width:767px){"+S+">p,"+S+">:is(ul,ol) li{font-size:1.0625rem;line-height:1.75}"+S+">h2{font-size:1.625rem;margin-top:4rem!important;margin-bottom:1.125rem!important}"+R+" .editorjs-content--sections>.tessol-section+.tessol-section>.container{padding-top:3rem}}"+"html.t-mr :is(.cal-breadcrumb__list,.val-crumbbar__list) li::before{content:none!important;display:none!important}html.t-mr .cal-breadcrumb__list li{display:inline-flex;align-items:center}html.t-mr .cal-breadcrumb__sep{margin:0 .5rem}html.t-mr :is(.val-page-hero__title,.cal-page-hero__title){font-size:clamp(1.625rem,1.2rem + 1vw,2rem)!important;font-weight:700!important}html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>p,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>:is(ul,ol) li{color:#1f2933!important;letter-spacing:0!important;font-size:1.125rem!important;line-height:1.85!important}html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>:is(p,ul,ol,table)+:is(p,ul,ol,table){margin-top:1.5rem!important}html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>h2{font-size:1.875rem!important;font-weight:700!important;color:#0E1A24!important;margin-top:5rem!important}html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>h2:first-child{margin-top:0!important}.t-mtoc a{color:#3a4550!important}@media (max-width:767px){html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>p,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>:is(ul,ol) li{font-size:1.0625rem!important;line-height:1.8!important}html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>h2{font-size:1.5rem!important;margin-top:3.5rem!important}}";
function crumbs(){if(window.__TESSOL_ZR)return;var m=location.pathname.match(/^\/(cal|val)\/insight(\/[^\/?#]+)?\/?$/);if(!m)return;var site=m[1],art=!!m[2],hub="인사이트",href="/"+site+"/insight";
var h1=document.getElementById("builder-page-title"),ttl=h1?h1.textContent.trim():"";
if(site==="val"){var ol=document.querySelector(".val-crumbbar__list");if(!ol||ol.getAttribute("data-t"))return;ol.setAttribute("data-t","1");
 [].slice.call(ol.querySelectorAll(":scope>li.val-crumb,:scope>li.val-crumbbar__sep")).forEach(function(li,i){li.parentNode.removeChild(li)});
 function sep(){var li=document.createElement("li");li.className="val-crumbbar__sep";li.setAttribute("aria-hidden","true");li.innerHTML='<img src="/assets/images/val/about/icon-crumb-line.svg" alt="" width="12" height="1">';return li}
 function item(text,link){var li=document.createElement("li");li.className="val-crumb";var e=document.createElement(link?"a":"span");e.className="val-crumb__btn"+(link?"":" t-mcur");if(link){e.href=link;e.setAttribute("data-layout","val")}else e.setAttribute("aria-current","page");var s=document.createElement("span");s.textContent=text;e.appendChild(s);li.appendChild(e);return li}
 ol.appendChild(sep());ol.appendChild(item(hub,art?href:null));if(art){var s1=sep(),l1=item(ttl,null);s1.classList.add("t-mlast");l1.classList.add("t-mlast");ol.appendChild(s1);ol.appendChild(l1)}}
else if(art){var ol2=document.querySelector(".cal-breadcrumb__list");if(!ol2||ol2.getAttribute("data-t"))return;ol2.setAttribute("data-t","1");var cur=ol2.querySelector(".cal-breadcrumb__current");if(!cur)return;if(ttl)cur.textContent=ttl;var li=cur.closest("li");
 var a=document.createElement("li");a.innerHTML='<a href="'+href+'" data-layout="cal"></a>';a.firstChild.textContent=hub;var s2=document.createElement("li");s2.className="cal-breadcrumb__sep";s2.setAttribute("aria-hidden","true");s2.innerHTML='<img src="/assets/images/cal/about/icon-crumb.svg" alt="" width="12" height="7">';
 ol2.insertBefore(a,li);ol2.insertBefore(s2,li)}}
function run(){
  var body=document.querySelector(B);if(!body)return;
  if(!document.getElementById("tt-micro-css")){var s=document.createElement("style");s.id="tt-micro-css";s.textContent=css;document.head.appendChild(s)}
  if(!/^\/(cal|val)\/insight(\/|$)/.test(location.pathname))return;
  var H=document.documentElement;H.classList.add("t-mr");try{crumbs()}catch(e){}
  if(body.querySelector(".t-mtoc"))return;
  var hs=[].filter.call(body.querySelectorAll(".editorjs-content--sections h2"),function(h){return !h.closest(".tessol-faq,.tessol-callout,.tessol-mixed")&&h.textContent.trim()});
  if(hs.length<3)return;
  var nav=document.createElement("nav");nav.className="t-mtoc";nav.setAttribute("aria-label","목차");
  var t=document.createElement("p");t.className="t-mtoc__t";t.textContent="목차";nav.appendChild(t);
  var ol=document.createElement("ol");nav.appendChild(ol);
  var links=hs.map(function(h,i){if(!h.id)h.id="sec-"+(i+1);var li=document.createElement("li"),a=document.createElement("a");a.href="#"+h.id;a.textContent=h.textContent.replace(/[\s ⁠]+/g," ").trim();
    a.addEventListener("click",function(e){e.preventDefault();scrollTo({top:h.getBoundingClientRect().top+scrollY-110,behavior:"smooth"});history.replaceState(null,"","#"+h.id)});
    li.appendChild(a);ol.appendChild(li);return a});
  body.insertBefore(nav,body.firstChild);H.classList.add("t-mr-toc");
  var cur=-1;function upd(){var k=-1;for(var i=0;i<hs.length;i++){if(hs[i].getBoundingClientRect().top<160)k=i;else break}if(k!==cur){if(cur>=0)links[cur].removeAttribute("aria-current");if(k>=0)links[k].setAttribute("aria-current","true");cur=k}}
  if(window.__tMtocUpd)removeEventListener("scroll",window.__tMtocUpd);window.__tMtocUpd=upd;addEventListener("scroll",upd,{passive:true});upd();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();document.addEventListener("hah:content-swapped",run)})();
;(function(){if(window.__TESSOL_READ)return;window.__TESSOL_READ="2";var css=".page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>p,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>p,.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>:is(ul,ol):not(.t-lc)>li,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>:is(ul,ol):not(.t-lc)>li{color:#1f2933!important;font-size:1.125rem!important;font-weight:400!important;line-height:1.85!important;letter-spacing:0!important;word-break:keep-all;overflow-wrap:break-word;text-wrap:pretty}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>h2+p,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>h2+p,.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>h3+p,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>h3+p{font-size:1.125rem!important;font-weight:400!important;color:#1f2933!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>:is(p,ul,ol,table,blockquote)+:is(p,ul,ol,table,blockquote),html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>:is(p,ul,ol,table,blockquote)+:is(p,ul,ol,table,blockquote){margin-top:1.5rem!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>p b,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>p b,.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>p strong,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>p strong,.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>:is(ul,ol)>li b,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>:is(ul,ol)>li b{font-weight:700;color:#0E1A24}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>h2,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>h2{font-size:1.875rem!important;line-height:1.35!important;font-weight:700!important;letter-spacing:-.02em!important;color:#0E1A24!important;margin-bottom:1.25rem!important;word-break:keep-all;text-wrap:balance}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>h3,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>h3{font-size:1.3125rem!important;line-height:1.45!important;font-weight:700!important;letter-spacing:-.01em!important;color:#0E1A24!important;margin-top:2.5rem!important;margin-bottom:.75rem!important;word-break:keep-all}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>h2+h3,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>h2+h3{margin-top:1rem!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>:is(ul,ol):not(.t-lc),html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>:is(ul,ol):not(.t-lc){width:100%!important;box-sizing:border-box!important;max-width:min(840px,100%)!important;margin-left:auto!important;margin-right:auto!important;padding-right:0!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>:is(ul,ol):not(.t-lc)>li,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>:is(ul,ol):not(.t-lc)>li{width:auto!important;max-width:none!important;padding-right:0!important;margin-bottom:.5rem!important;line-height:1.75!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>table,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>table{width:100%!important;max-width:min(840px,100%)!important;min-width:0!important;margin-left:auto!important;margin-right:auto!important;border-radius:0!important;font-size:1rem!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>table :is(th,td),html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>table :is(th,td){border-radius:0!important;line-height:1.6!important;color:#1f2933}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>table thead th,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>table thead th,.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>table tr:first-child th,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>table tr:first-child th{color:#fff!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>table tbody td:first-child,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>table tbody td:first-child{background:#f5f7f8!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>.tessol-mixed,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>.tessol-mixed{max-width:min(840px,100%)!important;margin-left:auto!important;margin-right:auto!important;display:grid!important;grid-template-columns:200px minmax(0,1fr)!important;gap:2rem!important;align-items:center!important;padding:1.75rem 0!important;border-top:1px solid #d6dce1!important;border-bottom:0!important;background:none!important;box-shadow:none!important;border-radius:0!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>.tessol-mixed:not(:has(.tessol-mixed__media img)),html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>.tessol-mixed:not(:has(.tessol-mixed__media img)){grid-template-columns:minmax(0,1fr)!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>.tessol-mixed .tessol-mixed__media,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>.tessol-mixed .tessol-mixed__media{grid-column:1!important;grid-row:1!important;order:0!important;width:100%!important;max-width:200px!important;margin:0!important;border-radius:0!important;background:#fff!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>.tessol-mixed .tessol-mixed__media img,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>.tessol-mixed .tessol-mixed__media img{width:100%!important;height:auto!important;aspect-ratio:auto!important;object-fit:contain!important;border-radius:0!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>.tessol-mixed .tessol-mixed__copy,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>.tessol-mixed .tessol-mixed__copy{grid-column:auto!important;grid-row:1!important;order:1!important;padding:0!important;margin:0!important;max-width:none!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>.tessol-mixed .tessol-mixed__title,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>.tessol-mixed .tessol-mixed__title{font-size:1.25rem!important;line-height:1.4!important;font-weight:700!important;letter-spacing:-.01em!important;color:#0E1A24!important;margin:0 0 .5rem!important;word-break:keep-all}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>.tessol-mixed .tessol-mixed__text,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>.tessol-mixed .tessol-mixed__text{font-size:1rem!important;line-height:1.7!important;color:#4a5560!important;margin:0 0 1rem!important;letter-spacing:0!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>.tessol-mixed .tessol-mixed__cta,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>.tessol-mixed .tessol-mixed__cta{border-radius:4px!important;box-shadow:none!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section:has(>.container>.tessol-mixed)>.container,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section:has(>.container>.tessol-mixed)>.container{padding-top:2.5rem!important;padding-bottom:0!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>.tessol-callout,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>.tessol-callout{max-width:min(840px,100%)!important;margin-left:auto!important;margin-right:auto!important;background:none!important;background-image:none!important;color:#0E1A24!important;border-radius:0!important;box-shadow:none!important;border:0!important;border-top:2px solid #0E1A24!important;border-bottom:1px solid #d6dce1!important;padding:1.75rem 0!important;display:flex!important;align-items:center;justify-content:space-between;gap:2rem}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>.tessol-callout::before,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>.tessol-callout::before,.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>.tessol-callout::after,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>.tessol-callout::after{content:none!important;display:none!important;background:none!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>.tessol-callout .tessol-callout__text,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>.tessol-callout .tessol-callout__text{font-size:1.125rem!important;line-height:1.7!important;font-weight:500!important;color:#0E1A24!important;margin:0!important;max-width:36rem}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>.tessol-callout .tessol-callout__cta,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>.tessol-callout .tessol-callout__cta{flex:none;background:#154670!important;color:#fff!important;border-radius:4px!important;box-shadow:none!important}@media (max-width:767px){.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>p,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>p,.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>:is(ul,ol):not(.t-lc)>li,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>:is(ul,ol):not(.t-lc)>li{font-size:1.0625rem!important;line-height:1.8!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>h2,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>h2{font-size:1.5rem!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>h3,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>h3{font-size:1.1875rem!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>.tessol-mixed,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>.tessol-mixed{grid-template-columns:minmax(0,1fr)!important;gap:1rem!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>.tessol-mixed .tessol-mixed__media,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>.tessol-mixed .tessol-mixed__media{max-width:140px!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>.tessol-mixed .tessol-mixed__copy,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>.tessol-mixed .tessol-mixed__copy{grid-row:auto!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>.tessol-mixed .tessol-mixed__title,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>.tessol-mixed .tessol-mixed__title{font-size:1.0625rem!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>.tessol-mixed .tessol-mixed__text,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>.tessol-mixed .tessol-mixed__text{font-size:.9375rem!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>.tessol-callout,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>.tessol-callout{display:block!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>.tessol-callout .tessol-callout__text,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>.tessol-callout .tessol-callout__text{margin-bottom:1rem!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>table,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>table{font-size:.9375rem!important}}.page-news-post #post-content .tessol-faq :is(.faq-wrap,.faq){list-style:none!important;margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important}.page-news-post #post-content .tessol-faq .faq{border-top:2px solid #0E1A24!important}.page-news-post #post-content .tessol-faq .faq-item{list-style:none!important;background:none!important;border:0!important;border-bottom:1px solid #d6dce1!important;border-radius:0!important;box-shadow:none!important;padding:0!important;margin:0!important;outline:0!important}.page-news-post #post-content .tessol-faq .faq-item__inner{padding:0!important;margin:0!important;background:none!important;border:0!important}.page-news-post #post-content .tessol-faq .faq-title{display:flex!important;align-items:flex-start;justify-content:space-between;gap:1.5rem;padding:1.375rem .25rem 1.375rem 0!important;margin:0!important;background:none!important;border:0!important;text-decoration:none!important;color:#0E1A24!important}.page-news-post #post-content .tessol-faq .faq-item__question{display:flex!important;gap:.625rem;margin:0!important;padding:0!important;font-size:1.125rem!important;font-weight:700!important;line-height:1.5!important;color:#0E1A24!important;background:none!important;text-decoration:none!important}.page-news-post #post-content .tessol-faq :is(.faq-item__subject,.faq-item__question span){background:none!important;text-decoration:none!important;border:0!important;color:inherit!important;padding:0!important}.page-news-post #post-content .tessol-faq .faq-item__chevron{flex:none;width:1.5rem;height:1.5rem;display:flex!important;align-items:center;justify-content:center;margin-top:.1rem;position:relative;transform:none!important;rotate:none!important}.page-news-post #post-content .tessol-faq .faq-item__chevron img{display:none!important}.page-news-post #post-content .tessol-faq .faq-item__chevron::before,.page-news-post #post-content .tessol-faq .faq-item__chevron::after{content:\"\";position:absolute;left:50%;top:50%;width:14px;height:2px;margin:-1px 0 0 -7px;background:#0E1A24}.page-news-post #post-content .tessol-faq .faq-item__chevron::after{transform:rotate(90deg)!important}.page-news-post #post-content .tessol-faq .faq-title.active .faq-item__chevron::after{transform:scaleX(1)!important}.page-news-post #post-content .tessol-faq .answer{display:none!important;padding:0 0 1.5rem!important;margin:0!important;background:none!important;border:0!important}.page-news-post #post-content .tessol-faq .faq-title.active+.answer{display:block!important}.page-news-post #post-content .tessol-faq .faq-item__answer{display:flex!important;gap:.625rem;margin:0!important;padding:0 2.5rem 0 0!important;font-size:1.0625rem!important;line-height:1.75!important;color:#1f2933!important;background:none!important}@media (max-width:767px){.page-news-post #post-content .tessol-faq .faq-item__question{font-size:1.0625rem!important}.page-news-post #post-content .tessol-faq .faq-item__answer{font-size:1rem!important;padding-right:0!important}}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>table,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>table{border-collapse:collapse!important;border:0!important;border-top:2px solid #0E1A24!important;border-bottom:1px solid #0E1A24!important;background:#fff!important;box-shadow:none!important;overflow:visible!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>table :is(th,td),html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>table :is(th,td){border:0!important;border-bottom:1px solid #e3e7ea!important;background:#fff!important;padding:.875rem 1rem!important;vertical-align:top!important;text-align:left;font-size:1rem!important;line-height:1.6!important;color:#1f2933!important;box-shadow:none!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>table :is(thead th,tr:first-child th),html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>table :is(thead th,tr:first-child th){background:#fff!important;color:#0E1A24!important;font-weight:700!important;border-bottom:1px solid #0E1A24!important;padding-top:.75rem!important;padding-bottom:.75rem!important;font-size:.9375rem!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>table tbody tr:last-child :is(td,th),html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>table tbody tr:last-child :is(td,th){border-bottom:0!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>table tbody td:first-child,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>table tbody td:first-child,.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>table tbody th,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>table tbody th{background:#fff!important;font-weight:600!important;color:#0E1A24!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>table .t-num,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>table .t-num{text-align:right!important;font-variant-numeric:tabular-nums;white-space:nowrap}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>table thead th.t-num,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>table thead th.t-num{text-align:right!important}html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section:first-child>.container{padding-top:2.75rem!important}html.t-mr :is(.cal-page-hero,.val-page-hero){background:#fff!important;min-height:0!important;height:auto!important;padding:3rem 0 2rem!important;border-bottom:1px solid #e3e7ea!important;overflow:visible!important}html.t-mr :is(.cal-page-hero,.val-page-hero) :is(.cal-page-hero__bg,.val-page-hero__bg){display:none!important}html.t-mr :is(.cal-page-hero,.val-page-hero) :is(.cal-page-hero__banner-inner,.val-page-hero__center){display:flex!important;flex-direction:column!important;align-items:flex-start!important;text-align:left!important;max-width:840px!important;margin:0 auto!important;padding:0 1.25rem!important;box-sizing:content-box!important;position:static!important;transform:none!important}html.t-mr :is(.cal-page-hero,.val-page-hero) :is(.cal-page-hero__title,.val-page-hero__title){order:2;font-size:2.25rem!important;line-height:1.35!important;font-weight:700!important;letter-spacing:-.025em!important;color:#0E1A24!important;text-align:left!important;margin:.75rem 0 0!important;max-width:none!important;text-wrap:balance}html.t-mr :is(.cal-page-hero,.val-page-hero) nav{order:1;margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;position:static!important;transform:none!important}html.t-mr :is(.cal-page-hero,.val-page-hero) :is(.cal-breadcrumb__list,.val-crumbbar__list){display:flex!important;flex-wrap:wrap;align-items:center!important;gap:0!important;margin:0!important;padding:0!important;background:none!important;border:0!important;list-style:none!important;font-size:.875rem!important;line-height:1.5!important}html.t-mr :is(.cal-page-hero,.val-page-hero) :is(.cal-breadcrumb__list,.val-crumbbar__list)>li{display:inline-flex!important;align-items:center!important;margin:0!important;padding:0!important;background:none!important;border:0!important}html.t-mr :is(.cal-page-hero,.val-page-hero) :is(.cal-breadcrumb__list,.val-crumbbar__list) :is(a,span,button){font-size:.875rem!important;line-height:1.5!important;color:#5b6670!important;font-weight:400!important;text-decoration:none!important;background:none!important;border:0!important;padding:0!important;margin:0!important;height:auto!important;min-height:0!important}html.t-mr :is(.cal-page-hero,.val-page-hero) :is(.cal-breadcrumb__list,.val-crumbbar__list) a:hover{color:#0E1A24!important;text-decoration:underline!important}html.t-mr :is(.cal-page-hero,.val-page-hero) :is(.cal-breadcrumb__current,.t-mcur,.t-mcur span){color:#0E1A24!important}html.t-mr :is(.cal-page-hero,.val-page-hero) :is(.cal-breadcrumb__sep,.val-crumbbar__sep) img{display:none!important}html.t-mr :is(.cal-page-hero,.val-page-hero) :is(.cal-breadcrumb__list,.val-crumbbar__list)>li:is(.cal-breadcrumb__sep,.val-crumbbar__sep){width:auto!important;height:auto!important;margin:0 .5rem!important}html.t-mr :is(.cal-page-hero,.val-page-hero) :is(.cal-breadcrumb__sep,.val-crumbbar__sep)::after{content:\"\\203A\";display:inline-block;font-size:.875rem;line-height:1.5;color:#9aa3ab}html.t-mr :is(.cal-page-hero,.val-page-hero) .val-crumb__chevron{display:none!important}@media (min-width:1200px){html.t-mr.t-mr-toc :is(.cal-page-hero,.val-page-hero) :is(.cal-page-hero__banner-inner,.val-page-hero__center){max-width:none!important;width:min(83rem,100%)!important;padding:0 0 0 max(1.25rem,calc((min(83rem,100vw) - 1272px) / 2 + 360px))!important;box-sizing:border-box!important}}@media (max-width:767px){html.t-mr :is(.cal-page-hero,.val-page-hero){padding:1.75rem 0 1.25rem!important}html.t-mr :is(.cal-page-hero,.val-page-hero) :is(.cal-page-hero__title,.val-page-hero__title){font-size:1.625rem!important}html.t-mr :is(.cal-page-hero,.val-page-hero) :is(.cal-breadcrumb__list,.val-crumbbar__list)>li.t-mlast{display:none!important}html.t-mr :is(.cal-page-hero,.val-page-hero) .cal-breadcrumb__list:has(>li:nth-child(5))>li:is(:last-child,:nth-last-child(2)){display:none!important}html.t-mr :is(.cal-page-hero,.val-page-hero){padding-top:1rem!important}}html.t-mr :is(.cal-page-hero,.val-page-hero){position:relative!important;background-color:#0E1A24!important;background-size:cover!important;background-position:center!important;border-bottom:0!important;padding:4.5rem 0 3rem!important}html.t-mr .cal-page-hero{background-image:url(https://cdn.jsdelivr.net/gh/ehdtlsdlek320-dot/tessol-tools@f7d701a/micro/img/cal_hero_temp_2400x640.webp)!important}html.t-mr .val-page-hero{background-image:url(https://cdn.jsdelivr.net/gh/ehdtlsdlek320-dot/tessol-tools@f7d701a/micro/img/val_hero_building_2400x640.webp)!important}html.t-mr :is(.cal-page-hero,.val-page-hero)::before{content:\"\"!important;display:block!important;position:absolute!important;inset:0!important;background:rgba(10,18,26,.66)!important;z-index:0!important;pointer-events:none}html.t-mr :is(.cal-page-hero,.val-page-hero)>*{position:relative!important;z-index:1!important}html.t-mr :is(.cal-page-hero,.val-page-hero) :is(.cal-page-hero__title,.val-page-hero__title){color:#fff!important}html.t-mr :is(.cal-page-hero,.val-page-hero) :is(.cal-breadcrumb__list,.val-crumbbar__list) :is(a,span,button){color:rgba(255,255,255,.82)!important}html.t-mr :is(.cal-page-hero,.val-page-hero) :is(.cal-breadcrumb__current,.t-mcur,.t-mcur span){color:#fff!important}html.t-mr :is(.cal-page-hero,.val-page-hero) :is(.cal-breadcrumb__sep,.val-crumbbar__sep)::after{color:rgba(255,255,255,.6)!important}@media (max-width:767px){html.t-mr .cal-page-hero{background-image:url(https://cdn.jsdelivr.net/gh/ehdtlsdlek320-dot/tessol-tools@f7d701a/micro/img/cal_hero_temp_m_900x600.webp)!important}html.t-mr .val-page-hero{background-image:url(https://cdn.jsdelivr.net/gh/ehdtlsdlek320-dot/tessol-tools@f7d701a/micro/img/val_hero_building_m_900x600.webp)!important}html.t-mr :is(.cal-page-hero,.val-page-hero){padding:2.5rem 0 2rem!important}}";function num(){var ts=document.querySelectorAll(".page-news-post #post-content .container>table,html.t-mr .page-builder-view__body .container>table");[].forEach.call(ts,function(t){if(t.getAttribute("data-tn"))return;t.setAttribute("data-tn","1");var rows=[].slice.call(t.rows);if(rows.length<3)return;var n=0;rows.forEach(function(r){n=Math.max(n,r.cells.length)});for(var c=1;c<n;c++){var ok=0,all=0;rows.slice(1).forEach(function(r){var x=r.cells[c];if(!x)return;var s=x.textContent.trim();if(!s)return;all++;if(/^[±~≈<>≤≥+\-–−]?\s*[\d.,]+(\s*[~–\-]\s*[\d.,]+)?\s*(%|℃|°C|K|m|mm|cm|km|g|kg|mg|L|mL|s|ms|min|h|Pa|kPa|MPa|bar|psi|V|mV|kV|A|mA|Ω|kΩ|MΩ|Hz|kHz|MHz|W|kW|%RH|%R\.H\.|ppm|개|점|대|회|년|개월|일|시간|분|초)?$/.test(s))ok++});if(all>1&&ok===all){rows.forEach(function(r){var x=r.cells[c];if(x)x.classList.add("t-num")})}}})}function run(){if(!document.querySelector(".page-news-post #post-content,.page-builder-view:is(.page-cal-inner,.page-val-inner)"))return;if(!document.getElementById("tt-read-css")){var s=document.createElement("style");s.id="tt-read-css";s.textContent=css;document.head.appendChild(s)}try{num()}catch(e){}}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();document.addEventListener("hah:content-swapped",run);window.addEventListener("load",run)})();

;(function(){if(window.__TESSOL_PHOTO)return;window.__TESSOL_PHOTO="1";
var B="https://cdn.jsdelivr.net/gh/ehdtlsdlek320-dot/tessol-tools@27cfc54/main/img/";
var M=[
["/about/overview/hero-measure.","v3/ov_measure_2560x1158","(주)테솔 교정사업부 전기 교정실 장비"],
["/about/overview/hero-calibrate.","v3/ov_calibrate_2560x1158","(주)테솔 교정사업부 온도 교정용 항온조"],
["/about/overview/hero-validate.","v3/ov_validate_2560x1158","(주)테솔 교정사업부 환경 챔버 교정 구역"],
["/about/cert/hero.","v3/cert_hero_2560x1152","(주)테솔 KOLAS 공인교정기관 인정서"],
["/about/cert/capabilities.","v3/cert_cap_936x1248","(주)테솔 교정사업부 환경 챔버 교정 구역"],
["/cal/hero/hero-bg.","v3/cal_hero_1920x1080","(주)테솔 온도 교정실 전경"],
["/cal/solution/card-onestop.","v3/cal_onestop_800x1160","(주)테솔 온도 교정실 항온조"],
["/cal/solution/card-kolas.","v3/cal_kolas_1160x652","(주)테솔 KOLAS 공인교정기관 인정서"],
["/cal/solution/card-integrity.","v3/cal_integrity_1160x652","(주)테솔 전기 교정실 기준 장비"],
["/cal/quick/bg.","v3/cal_quick_2400x1559","(주)테솔 환경 챔버 교정실"],
["/cal/about/greeting-bg.","v3/cal_greeting_2048x986","(주)테솔 질량 교정실"],
["/cal/necessity/card-2.","v3/cal_nec2_1200x600","(주)테솔 온도 교정실 항온조"],
["/cal/annual/bg.","v3/cal_annual_2400x1440","(주)테솔 전기 교정실"],
["/val/hero/hero-bg.","https://www.tessol.com/uploads/editor/2026/11/1795916001_80901fe2292aa0d55eed.webp","(주)테솔 교정실의 항온항습 챔버와 액체 항온조"],
["/val/consult/lab.","v3/val_consult_1600x1059","(주)테솔 챔버 교정·검증 구역"],
["/val/about/hero-bg.","v4/val_about_hero","(주)테솔 환경 챔버 교정·검증 구역"],
["/val/service/hero-bg.","v4/val_service_hero","온습도 매핑용 데이터로거가 놓인 챔버 내부"],
["/val/infra/hero-bg.","v4/val_infra_hero","(주)테솔 환경 챔버 설비"],
["/val/cases/hero-bg.","v4/val_cases_hero","(주)테솔 압력 교정 설비"],
["/val/contact/hero-bg.","v4/val_contact_hero","(주)테솔 전기 교정실"],
["/val/solution/equipment.","v4/val_sol_equipment_1200x674","(주)테솔 환경 챔버 교정·검증 구역"],
["/val/solution/mapping.","v4/val_sol_mapping_1200x674","의약품 보관 창고 랙"],
["/val/solution/csv.","v4/val_sol_csv_1200x674","생산 설비 제어 컴퓨터를 조작하는 작업자"],
["/val/service/mapping-spot.","v4/val_map_spot_960x640","고층 랙이 늘어선 물류 창고"],
["/val/service/mapping-sim.","v4/val_map_sim_960x640","챔버 안에 배치한 온습도 데이터로거"],
["/val/service/csv-access.","v4/val_csv_access_1400x700","사용자 계정 로그인 화면"],
["/val/service/csv-audit.","v4/val_csv_audit_1400x700","측정 데이터 추이를 검토하는 연구원"],
["/val/service/csv-sign.","v4/val_csv_sign_1400x700","태블릿 전자서명"],
["/val/service/csv-backup.","v4/val_csv_backup_1400x700","데이터 백업 서버실"],
["/val/cases/consult-hero.","v4/val_consult_hero_1400x700","밸리데이션 결과 검토 회의"],
["/val/infra/process-protocol.","v4/val_proc_protocol_1536x1024","시험 계획서에 결과를 기록하는 연구원"],
["/val/infra/process-vmp.","v4/val_proc_vmp_1536x1024","밸리데이션 기본 계획서 문서"],
["/val/infra/process-report.","v4/val_proc_report_1536x1024","밸리데이션 보고서 검토"],
["/cal/tcs/login-bg.","v4/cal_tcs_login","(주)테솔 환경 챔버 교정실"],
["/cal/tcs/verify-bg.","v4/cal_tcs_verify","(주)테솔 온도 교정용 흑체·건식 교정기"]];
var EQ={};
function eqs(){for(var c in EQ){var L=EQ[c],im=document.querySelectorAll("."+c+" img");for(var i=0;i<im.length&&i<L.length;i++){var e=im[i];if(e.getAttribute("data-t-photo"))continue;e.removeAttribute("srcset");e.src=B+"v4/"+L[i][0]+"_1200x900.webp";e.alt=L[i][1];e.setAttribute("data-t-photo","1");e.style.cssText="position:absolute;inset:0;top:0;left:0;right:0;bottom:0;width:100%;height:100%;max-width:none;object-fit:cover"}}}
function eqb(){var P="/products/",IMS="position:absolute;inset:0;top:0;left:0;right:0;bottom:0;width:100%;height:100%;max-width:none;object-fit:cover";
var UQ={"c_1594a":"1795915987_e1c41e65f3cfa66ff76c","c_5699":"1795915988_9b92d53a7ac1b041901d","c_5901":"1795915989_4febc8f2d15a655b56e1","c_6270a":"1795915989_9e247dab1abc625cb0f8","c_8588a":"1795915990_b04b752b038bd42d9fce","eq_bath_row":"1795915990_4a34733a59eb1b05a9a8","eq_blackbody":"1795915991_abbfeff96f761dfe4232","eq_elec":"1795915991_6f9c6781dc85eac93695","eq_kambic2":"1795915992_2f871600e24da1a41825","eq_kk105":"1795915993_aa1545cf8d9c7769076e","eq_mass":"1795915994_5a34bf720216a0b07efb","eq_michell":"1795915994_11d8eea1a83b08295955","eq_ref1523":"1795915995_4baa7f6c59adeaff7691","hw_xflat":"1795915995_e60c62aad598e9ec7a5a","p_bench":"1795915996_65f8068d1fcf71d71584","v_1502a":"1795915996_ee86b62b719dc5d1bd59","v_7321":"1795915997_2727527c0704dee5d2e7","v_cobaltx":"1795915997_fc2e02e2895e6c88c1b0","v_hitemp140":"1795915998_797006f179390e04e13f","v_lyotemp":"1795915998_ca795a61d9b2d4e1785f","v_novaspy":"1795915999_7caef2ee14a81f77dd80","v_rhtemp1000is":"1795915999_f4cd83f2826d3cbee1db","v_rhtemp101a":"1795915999_6b56c6a3194f3783fd60","v_rtdtempx16":"1795916000_5b71dd08cf53b4add3fd","v_temp101a":"1795916001_501d3b6b7b89aaa294c0","v_p3":"1795915981_ddf844c3b16b23d6f374"};UQ.hw_nanovacq=B+'v4/hw_nanovacq_1200x900.webp';UQ.hw_picovacq=B+'v4/hw_picovacq_1200x900.webp';function im(n,a){var u=UQ[n];u=u.indexOf('http')==0?u:'/uploads/editor/2026/11/'+u+'.webp';return '<img src="'+u+'" alt="'+a+'" data-t-photo="1" loading="lazy" style="'+IMS+'">'}
function cap(c,h){return h?'<a class="t-eq-lk" href="'+P+h+'">'+c+'</a>':c}
function tb(R){var s='<table class="t-eq"><thead><tr><th scope="col">구분</th><th scope="col">제조사·모델</th></tr></thead><tbody>';for(var i=0;i<R.length;i++){var r=R[i];s+=r[2]?'<tr><td><strong>'+r[0]+'</strong></td><td><strong>'+r[1]+'</strong></td></tr>':'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>'}return s+'</tbody></table>'}
if(!document.getElementById("t-eq-css")){var st=document.createElement("style");st.id="t-eq-css";st.textContent=".t-eq{width:100%;border-collapse:collapse;margin:28px 0 8px;font-size:15px;line-height:1.55;text-align:left}.t-eq th{background:#eef2f6;font-weight:700;color:#1f2a36;padding:11px 14px;border-top:1px solid #c9d2dc;border-bottom:1px solid #c9d2dc}.t-eq td{padding:11px 14px;border-bottom:1px solid #dde3ea;color:#333;vertical-align:top}.t-eq td:first-child{width:34%;color:#1f2a36}.t-eq-lead{margin:-4px 0 22px;font-size:16px;line-height:1.7;color:#444}.t-eq-intro{margin:0 0 40px;font-size:17px;line-height:1.75;color:#444}a.t-eq-lk{color:inherit;text-decoration:none;border-bottom:1px solid #9aa7b4}a.t-eq-lk:hover{border-bottom-color:#1f2a36}.val-hw__copy .t-eq{margin-top:22px}.cal-header__cta--mobile,.cal-header__cta--mobile *,.val-header__cta--mobile,.val-header__cta--mobile *{color:#fff!important;-webkit-text-fill-color:#fff!important}@media(max-width:767px){.t-eq{font-size:14px}.t-eq th,.t-eq td{padding:9px 8px}.t-eq-intro{font-size:15px}.t-eq-lead{font-size:15px}}";document.head.appendChild(st)}
var cm=document.querySelector(".cal-equip__main");
if(cm&&!cm.getAttribute("data-t-eq")){cm.setAttribute("data-t-eq","1");
var G=[["온도 표준기","1차급 표준 백금저항온도계와 물의 삼중점 셀을 맨 위 기준으로 두고, 기준 온도계·액체 항온조·흑체로까지 같은 소급 체계로 운용합니다.",[["c_1594a","Fluke 1594A Super-Thermometer<br>SPRT 측정용 기준 저항 브리지",""],["c_5699","Fluke 5699 표준 백금저항온도계(SPRT)<br>-200 ℃ ~ 661 ℃","calibration/primary-temperature-standard/fluke-5699-sprt"],["c_5901","Fluke 5901 물의 삼중점 셀<br>ITS-90 고정점 0.01 ℃","calibration/primary-temperature-standard/fluke-5901-tpw-cell"],["eq_ref1523","Fluke 1523 기준 온도계와 액체 항온조<br>테솔 교정실",""],["eq_bath_row","Fluke Calibration 액체 항온조<br>테솔 교정실","calibration/liquid-bath/fluke-6331-7341-7381"],["eq_blackbody","흑체로(Fluke 4180·4181, Baluntech)<br>테솔 교정실","calibration/blackbody/fluke-4180-4181"]],
[["표준 백금저항온도계(SPRT)","Fluke 5699, 5628",1],["물의 삼중점 셀","Fluke 5901D",1],["기준 온도계 브리지·리드아웃","Fluke 1594A Super-Thermometer, 1529, 1586A, 1502A, 1523, 1524",1],["액체 항온조","Fluke 7321, 7381, 6331, 6050H"],["마이크로 배스","Leyro LCB30, Giussani Fluid200+T, Sansel TCAL1501, Measurax"],["드라이블록·열전대 교정로","Fluke 9142, 9172, 9190A, 9118A, D-MEI DY-GTL-D"],["극저온 교정기","EDL Cryo-Cal"],["흑체로","Fluke 4180, 4181, Baluntech BL673, BL676, BL678A, BL633"],["표준 복사온도계","Heitronics TRT II, KT19.82II, Sensortherm DS09"],["프로세스 교정기","Fluke 7526A, 743B, Additel 226, Baluntech BL987"],["온도 데이터 수집","MadgeTech RTDTempX12, HiTemp140, Graphtec GL260·GL450·GL860"]]],
["습도 표준기","냉각거울식 노점계를 기준으로 삼아 항온항습 챔버 안에서 습도계, 트랜스미터, 로거를 비교 교정합니다.",[["eq_michell","Michell 노점 센서와 교정 중인 온습도계<br>Kambic 챔버 내부",""],["eq_kk105","Kambic KK-105 CHLT 항온항습 챔버<br>테솔 교정실",""],["eq_kambic2","Kambic 항온항습 챔버와 기준 센서 배선<br>테솔 교정실",""]],
[["냉각거울식 노점계","Michell Optidew OPT401, RH Systems 473, Baluntech BL783",1],["항온항습 챔버","Kambic KK-105 CHLT, KK-190 CHLT"],["습도 발생기","GEO Calibration 2000SP, Baluntech BL765"],["기준 습도 프로브","Rotronic HygroClip2(HP23)"]]],
["압력 표준기","모듈형 자동 압력 교정기와 피스톤 게이지로 진공부터 고압까지 범위를 나눠 교정합니다.",[["c_6270a","Fluke 6270A 압력 컨트롤러·교정기<br>모듈형, 진공 ~ 20 MPa","calibration/automatic-pressure-calibrator/fluke-calibration-6270a"],["p_bench","압력 교정 벤치: PDK 피스톤 게이지·압력 발생기<br>테솔 교정실",""]],
[["자동 압력 교정기","Fluke 6270A(PM200·PM500 모듈)",1],["압력 교정기","GE Druck DPI611, Leyro LPG300, PDK PCS-P100·MPC-L"],["디지털 기준 압력계","Additel ADT681, Ralston, PDK"],["진공계","Testo 552, Tecnosoft Pirani 로거"]]],
["전기 표준기","8.5자리 레퍼런스 멀티미터와 고성능 다기능 교정기로 전압, 전류, 저항을 교정합니다.",[["c_8588a","Fluke 8588A 8.5자리 레퍼런스 멀티미터<br>10 V dc 1년 2.7 µV/V","calibration/precision-multimeter/fluke-8588a"],["eq_elec","Fluke 다기능 교정기 랙<br>테솔 전기 교정실",""]],
[["레퍼런스 멀티미터","Fluke 8588A, 8846A",1],["다기능 교정기","Fluke 5730A, 5522A, 5560A",1],["전류 확장","Fluke 52120A, 3 kA·6 kA 코일"],["오실로스코프 교정기","Fluke 9500C"],["저항·전류·고전압 표준","Ohm-Labs, IET Labs"],["LCR·임피던스","Meatest M550, HP 4284A"],["주파수·시간","Pendulum CNT-91, GPS-12R"],["신호 발생기","Keysight 33509B"]]],
["질량·역학·길이 표준기","방풍 케이스 안의 정밀 전자저울과 E2급 분동으로 저울과 분동을 교정합니다.",[["eq_mass","정밀 전자저울과 방풍 케이스<br>테솔 질량 교정실",""]],
[["정밀 전자저울","Sartorius MCA225S, MCA6.6S, MCM5004, MCM40K3",1],["표준 분동","Sartorius E2·F1급 세트"],["로드셀","Bongshin"],["토크 테스터","Tohnichi"],["길이","Mitutoyo 게이지블록, 옵티컬 플랫"],["유량","Micro Motion 질량유량계"]]],
["교정실 환경 기록","교정실 온도와 습도는 JRI NOVA SPY 무선 로거로 상시 기록하고 관리합니다. 교정 결과에 영향을 주는 환경 조건을 실시간으로 확인합니다.",[["v_novaspy","JRI NOVA SPY<br>교정실 온습도 상시 기록","logger/wireless-data-logger/jri-nova-spy-digital"]],[["환경 온습도 기록","JRI NOVA SPY Digital",1]]]];
var h="";for(var g=0;g<G.length;g++){var C=G[g][2];h+='<section class="cal-equip__group"><h3 class="cal-equip__name">'+G[g][0]+'</h3><p class="t-eq-lead">'+G[g][1]+'</p>';for(var k=0;k<C.length;k+=2){h+='<div class="cal-equip__row">';for(var j=k;j<k+2&&j<C.length;j++){var c=C[j];h+='<figure class="cal-equip__card"><div class="cal-equip__shot">'+im(c[0],c[1].replace(/<br>/g," ").replace(/<[^>]+>/g,""))+'</div><figcaption class="cal-equip__cap">'+cap(c[1],c[2])+'</figcaption></figure>'}h+='</div>'}h+=tb(G[g][3])+'</section>'}
cm.innerHTML=h;var t2=document.querySelector(".cal-equip__title");if(t2){t2.innerHTML="공인교정 성적서를 <br>뒷받침하는 표준기";t2.removeAttribute("data-aos");var ip=document.createElement("p");ip.className="t-eq-intro";ip.textContent="(주)테솔 교정실이 KOLAS 공인교정에 실제로 쓰는 표준기입니다. 상위 기준기를 맨 앞에 두었고, 사진은 교정실 실사와 제조사 제품 사진을 함께 실었습니다.";cm.insertBefore(ip,cm.firstChild)}}
var vl=document.querySelector(".val-hw__list");
if(vl&&!vl.getAttribute("data-t-eq")){vl.setAttribute("data-t-eq","1");
var V=[["온습도 매핑용 데이터로거 (MadgeTech)","냉장고, 창고, 챔버의 온도·습도 분포를 측정하는 독립형 로거입니다. 330대 이상을 운용하고 있어 넓은 창고도 한 번에 배치할 수 있습니다.",[["v_rhtemp101a","MadgeTech RHTemp101A<br>온습도 데이터로거","logger/temperature-humidity-logger/madgetech-rhtemp101a"],["v_temp101a","MadgeTech Temp101A<br>온도 데이터로거","logger/temperature-logger/madgetech-temp101a"]],[["온습도 로거","MadgeTech RHTemp101A, RHTemp2000, LynxPro-RH",1],["온도 로거","MadgeTech Temp101A",1]]],
["현장 시험 실시간 감시 (JRI NOVA SPY)","72시간 연속 시험처럼 긴 현장 테스트에는 NOVA SPY 실시간 무선 로거를 함께 설치합니다. 온도·습도가 기준을 벗어나면 바로 알림을 받아 현장에서 빠르게 대응합니다.",[["v_novaspy","JRI NOVA SPY<br>실시간 무선 온습도 로거","logger/wireless-data-logger/jri-nova-spy-digital"]],[["실시간 무선 로거","JRI NOVA SPY Digital",1]]],
["멸균·동결건조 공정용 고온 무선 로거 (MadgeTech, JRI-TMI)","고압증기 멸균기, 건열 멸균기, EO(산화에틸렌) 멸균기, 동결건조기 안에 직접 넣어 공정 중 온도·습도·압력을 기록합니다. EO 멸균 밸리데이션을 위해 본질안전 방폭형 RHTemp1000IS를 새로 도입했습니다.",[["v_hitemp140","MadgeTech HiTemp140<br>고온 데이터로거","logger/temperature-logger/madgetech-hitemp140"],["v_rhtemp1000is","MadgeTech RHTemp1000IS<br>EO 멸균용 본질안전 온습도 로거","logger/temperature-humidity-logger/madgetech-rhtemp1000is"],["v_lyotemp","MadgeTech LyoTemp<br>동결건조용 데이터로거","logger/temperature-logger/madgetech-lyotemp"],["hw_nanovacq","JRI-TMI NanoVACQ<br>무선 밸리데이터","logger/temperature-logger/jri-tmi-nanovacq-temperature"],["hw_picovacq","JRI-TMI PicoVACQ<br>소형 무선 밸리데이터","logger/temperature-logger/jri-tmi-picovacq-temperature"]],[["고온 로거","MadgeTech HiTemp140, HiTemp140-5.25",1],["EO 멸균용 온습도 로거","MadgeTech RHTemp1000IS(본질안전 방폭형)",1],["무선 밸리데이터","JRI-TMI NanoVACQ, PicoVACQ",1],["동결건조 로거","MadgeTech LyoTemp"],["압력 로거","MadgeTech PR140"]]],
["다채널 유선 밸리데이터 (JRI-TMI, Baluntech, MadgeTech)","여러 측정 지점을 한 장치로 동시에 기록해 멸균기, 오븐, 챔버의 온도 균일성을 확인합니다.",[["hw_xflat","JRI-TMI VACQ xFlat<br>16채널 열전대 밸리데이터","logger/multichannel-logger/jri-tmi-vacq-xflat"],["v_p3","Baluntech(INON) Validator P3<br>유선 밸리데이션 시스템","logger/wired-validator/baluntech-validation-system"],["v_rtdtempx16","MadgeTech RTDTempX16<br>16채널 RTD 데이터로거","logger/multichannel-logger/madgetech-rtdtempx"]],[["열전대 밸리데이터","JRI-TMI VACQ xFlat 16T",1],["유선 밸리데이션 시스템","Baluntech(INON) Validator P3, 16채널 온도 수집 모듈(TAM)",1],["다채널 로거","MadgeTech RTDTempX16, RTDTempX12, Titan S8"]]],
["현장 기준 온도계와 온도 발생장치 (Fluke)","검증 전후에 로거와 센서를 현장에서 기준값과 비교해 측정값이 맞는지 확인합니다.",[["v_1502a","Fluke 1502A 기준 온도계<br>(사진: 1502A·1504)","calibration/standard-thermometer/fluke-1502a-1504"],["v_7321","Fluke 7321 액체 항온조","calibration/liquid-bath/fluke-6331-7341-7381"]],[["기준 온도계","Fluke 1502A, 5628 SPRT",1],["온도 발생장치","Fluke 7321·7381 액체 항온조, 9172 드라이블록"],["현장 측정기","Fluke 62 MAX, 179, 1507, 802EN"]]],
["상시 모니터링·클린룸 측정기","보관 구역 상시 모니터링과 클린룸 적격성 평가에 쓰는 측정기입니다.",[["v_cobaltx","Dickson Cobalt X<br>무선 온습도 모니터링 로거","logger/temperature-logger/dickson-cobalt-x"]],[["상시 모니터링","Dickson Cobalt X",1],["입자 계수기·공기 시료 채취기","CLiMET CI-752X, CI-1054, CI-95, Orum Trio.Bas"],["에어로졸 광도계","ATI 2i"],["풍속·차압계","TSI 9565-P"],["CO₂·O₂ 측정기","Vaisala MI70, Okolab LEO"],["기준 습도계","Kaymont KPPRHT-1"],["조도·UV 측정기","REED, Lutron"]]]];
var s="";for(var a=0;a<V.length;a++){var F=V[a][2];s+='<section class="val-hw__group"><div class="val-hw__block"><div class="val-hw__copy"><h3 class="val-hw__name">'+V[a][0]+'</h3><p class="val-hw__text">'+V[a][1]+'</p>'+tb(V[a][3])+'</div><div class="val-hw__photos">';for(var b=0;b<F.length;b++){var f=F[b];s+='<figure class="val-hw__figure"><div class="val-hw__shot">'+im(f[0],f[1].replace(/<br>/g," ").replace(/<[^>]+>/g,""))+'</div><figcaption class="val-hw__cap">'+cap(f[1],f[2])+'</figcaption></figure>'}s+='</div></div></section>'}
vl.innerHTML=s;var t3=document.querySelector(".val-hw__title");if(t3){t3.innerHTML="테솔이 공급하는 장비로 <br>직접 검증합니다.";t3.removeAttribute("data-aos");var vp=document.createElement("p");vp.className="t-eq-intro";vp.textContent="(주)테솔 밸리데이션사업부는 테솔이 국내에 공급하고 기술 지원하는 MadgeTech, JRI-TMI, Dickson, Fluke 장비로 매핑과 검증을 수행합니다. 장비 설정과 데이터 해석을 직접 맡아 온 사업부라 현장에서 생기는 문제를 바로 풀 수 있습니다. 검증에 쓴 것과 같은 장비를 도입하시면 이후 상시 모니터링과 재검증도 같은 방식으로 이어 가실 수 있습니다.";vl.insertBefore(vp,vl.firstChild)}}}
function sw(){var im=document.querySelectorAll("img");for(var i=0;i<im.length;i++){var e=im[i],s=e.getAttribute("src")||"";if(s.indexOf("/assets/images/")<0)continue;for(var j=0;j<M.length;j++){if(s.indexOf(M[j][0])>-1){var nu=M[j][1].indexOf("http")==0?M[j][1]:B+M[j][1]+".webp";e.removeAttribute("srcset");var pp=e.parentNode;if(pp&&pp.tagName==="PICTURE"){var ss=pp.querySelectorAll("source");for(var k=0;k<ss.length;k++){ss[k].setAttribute("srcset",nu);ss[k].setAttribute("type","image/webp")}}e.src=nu;e.alt=M[j][2];e.setAttribute("data-t-photo","1");break}}}}
var R3="html.t-mr :is(.cal-page-hero,.val-page-hero)::before{background:linear-gradient(180deg,rgba(10,18,26,.12) 0%,rgba(10,18,26,.40) 45%,rgba(10,18,26,.74) 100%)!important}html.t-mr :is(.cal-page-hero,.val-page-hero) :is(.cal-page-hero__title,.val-page-hero__title){text-shadow:0 1px 14px rgba(0,0,0,.35)!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>table :is(thead th,tr:first-child th),html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>table :is(thead th,tr:first-child th){background:#e8eef4!important;color:#0E1A24!important;font-weight:700!important;border-bottom:1px solid #0E1A24!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>table tbody td:first-child,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>table tbody td:first-child,.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>table tbody th,html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>table tbody th{font-weight:700!important;color:#0E1A24!important}.page-news-post #post-content .editorjs-content--sections>.tessol-section>.container>table :is(strong,b),html.t-mr .page-builder-view:is(.page-cal-inner,.page-val-inner) .page-builder-view__body .editorjs-content--sections>.tessol-section>.container>table :is(strong,b){font-weight:700!important;color:#0E1A24!important}";
var css=".t-locph{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin:40px 0 0}.t-locph figure{margin:0}.t-locph img{display:block;width:100%;aspect-ratio:3/2;object-fit:cover;border-radius:0}.t-locph figcaption{margin-top:10px;font-size:15px;line-height:1.6;color:#4a5560}@media(max-width:767px){.t-locph{grid-template-columns:1fr;gap:24px;margin-top:28px}}";
function loc(){if(document.querySelector(".t-locph"))return;var p=location.pathname.replace(/\/+$/,""),host=null,wrap=null;
if(p==="/about/location"){var b=document.querySelector(".about-location-block");if(b){host=b.parentNode;wrap=document.createElement("section");wrap.className="about-location-block t-locph-sec";wrap.innerHTML='<div class="container"></div>';host.insertBefore(wrap,b.nextSibling);host=wrap.firstChild}}
else if(p==="/cal/about/location"){var f=document.querySelector(".cal-loc__map");if(f)host=f.parentNode}
if(!host)return;var st=document.getElementById("tt-photo-css");if(!st){st=document.createElement("style");st.id="tt-photo-css";st.textContent=css;document.head.appendChild(st)}
var d=document.createElement("div");d.className="t-locph";
d.innerHTML='<figure><img src="'+B+'loc_building_1200x800.webp" alt="(주)테솔 본사 건물 외관 - 경기도 용인시 기흥구 흥덕1로 13 흥덕IT밸리" loading="lazy" width="1200" height="800"><figcaption>(주)테솔 건물 외관</figcaption></figure><figure><img src="'+B+'loc_entrance_1200x800.webp" alt="(주)테솔 교정사업부 입구 - 장비를 직접 가져오실 때 들어오는 문" loading="lazy" width="1200" height="800"><figcaption>교정사업부 입구. 장비를 직접 가져오실 때 이 문으로 들어오시면 됩니다.</figcaption></figure>';
host.appendChild(d)}
function r3(){var a=document.getElementById("tt-read-css");if(!a)return;var b=document.getElementById("tt-read3-css");if(!b){b=document.createElement("style");b.id="tt-read3-css";b.textContent=R3}if(a.nextSibling!==b)a.parentNode.insertBefore(b,a.nextSibling)}
function run(){if(!window.__TESSOL_ZR){try{sw()}catch(e){}try{eqb()}catch(e){}try{eqs()}catch(e){}try{loc()}catch(e){}}try{r3()}catch(e){}}
run();if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);window.addEventListener("load",run);document.addEventListener("hah:content-swapped",run)})();
;(function(){if(window.__TESSOL_ZR||window.__TESSOL_BRDNAME)return;window.__TESSOL_BRDNAME="1";
function run(){var p=location.pathname;var cal=/^\/cal\/(service\/news|cal_news\/)/.test(p),val=/^\/val\/(cases\/stories|val_stories\/)/.test(p);if(!cal&&!val)return;var N="인사이트";
document.title=document.title.replace("공지·현장 갤러리",N).replace(" | 수행 사례 | "," | "+N+" | ").replace(/^수행 사례 \|/,N+" |");
var h=document.querySelector(".cal-page-hero__title,.val-page-hero__title");if(h&&h.textContent.trim()!==N)h.textContent=N;
var ol=document.querySelector(".cal-breadcrumb__list");if(ol&&!ol.getAttribute("data-tn")){ol.setAttribute("data-tn","1");var li=[].slice.call(ol.children),cur=ol.querySelector(".cal-breadcrumb__current");for(var i=2;i<li.length;i++){if(cur&&li[i].contains(cur))break;li[i].parentNode.removeChild(li[i])}if(cur)cur.textContent=N}
var vc=document.querySelectorAll(".val-crumb");if(vc.length>1&&!vc[0].getAttribute("data-tn")){vc[0].setAttribute("data-tn","1");var b=vc[0].querySelector(".val-crumb__btn span")||vc[0].querySelector(".val-crumb__btn");if(b)b.textContent=N;for(var j=1;j<vc.length;j++)vc[j].parentNode.removeChild(vc[j])}
var ib=document.querySelectorAll(".insight-breadcrumb__link");for(var k=0;k<ib.length;k++){var t=ib[k].textContent.trim();if(t==="cal"){ib[k].textContent="교정";ib[k].setAttribute("href","/cal/")}else if(t==="val"){ib[k].textContent="밸리데이션";ib[k].setAttribute("href","/val/")}else if(t==="공지·현장 갤러리"||t==="수행 사례"){ib[k].textContent=N;ib[k].setAttribute("href",cal?"/cal/service/news":"/val/cases/stories")}}}
function go(){try{run()}catch(e){}}go();if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);window.addEventListener("load",go)})();
;(function(){if(window.__TESSOL_BRDCSS)return;window.__TESSOL_BRDCSS="1";
var c=".cal-news,.val-stories{min-width:0;max-width:100%;overflow-x:clip}.cal-news__tabs,.val-stories__tabs{gap:0 28px!important;border-bottom:1px solid #dfe4e9;flex-wrap:wrap}.cal-news__tab,.val-stories__tab{border-radius:0!important;background:transparent!important;padding:12px 0!important;margin-bottom:-1px;border-bottom:2px solid transparent!important;color:#5e6a75!important;font-size:17px!important}.cal-news__tab:hover,.val-stories__tab:hover{color:#0E1A24!important}.cal-news__tab.is-active,.val-stories__tab.is-active{color:#0E1A24!important;font-weight:700;border-bottom-color:#0E1A24!important}.cal-news__card,.val-stories__card{box-shadow:none!important;border-bottom:1px solid #dfe4e9}.editorjs-content .image-tool__image{border-radius:0!important;box-shadow:none!important;border:0!important}.editorjs-content .image-tool__caption{margin-top:10px;font-size:15px;line-height:1.6;color:#4a5560}@media(max-width:1023px){.cal-news__grid,.val-stories__grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:40px 24px!important}}@media(max-width:767px){.cal-news__grid,.val-stories__grid{grid-template-columns:minmax(0,1fr)!important;gap:32px!important}.cal-news__tabs,.val-stories__tabs{flex-wrap:nowrap;overflow-x:auto;max-width:100%;width:100%;box-sizing:border-box;-webkit-overflow-scrolling:touch;gap:0 22px!important}.cal-news__tab,.val-stories__tab{white-space:nowrap;font-size:16px!important;flex:0 0 auto}}";
function add(){if(document.getElementById("tt-brd-css"))return;var s=document.createElement("style");s.id="tt-brd-css";s.textContent=c;(document.head||document.documentElement).appendChild(s)}
try{add()}catch(e){}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",add)})();
;(function(){if(window.__TESSOL_ZR||window.__TESSOL_HARDNAV)return;window.__TESSOL_HARDNAV="1";
var RE=/^\/cal\/cal_news\//;
function mark(a){try{var u=new URL(a.getAttribute("href"),location.href);if(u.origin===location.origin&&RE.test(u.pathname)&&!RE.test(location.pathname))a.setAttribute("data-layout","none")}catch(e){}}
document.addEventListener("click",function(e){var a=e.target&&e.target.closest?e.target.closest("a[href]"):null;if(a)mark(a)},true);
document.addEventListener("mouseover",function(e){var a=e.target&&e.target.closest?e.target.closest("a[href]"):null;if(a)mark(a)},true);
})();
;(function(){if(window.__TESSOL_ZR||window.__TESSOL_PHFIX)return;window.__TESSOL_PHFIX="1";
var c=".cal-solution__card--wide:not(.cal-solution__card--dark) .cal-solution__card-media[data-t-photo]{filter:brightness(.48)}.cal-solution__card--wide:not(.cal-solution__card--dark) :is(.cal-solution__card-body,.cal-solution__card-title,.cal-solution__card-text){color:#fff!important;-webkit-text-fill-color:#fff!important}.cal-quick__card{padding-left:18px!important;padding-right:18px!important;box-sizing:border-box}.cal-quick__card-text{white-space:normal!important;word-break:keep-all}";
function add(){if(document.getElementById("tt-phfix-css"))return;var s=document.createElement("style");s.id="tt-phfix-css";s.textContent=c;(document.head||document.documentElement).appendChild(s)}
add();if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",add)})();
/* 교정·밸 마이크로 페이지 화면 보정(2026-11-29 전체 점검): 원본 게시판 목록 주소 → 마이크로 목록, 교정 메인 솔루션 좌우 여백, 조직도 카드 넘침 */
;(function(){if(window.__TESSOL_MFIX)return;window.__TESSOL_MFIX="1";
var p=location.pathname.replace(/\/+$/,"");
var LM={"/cal/cal_news":"/cal/service/news","/val/val_stories":"/val/cases/stories"};
if(LM[p]&&!/[?&](category_id|sfield|skeyword|page)=/.test(location.search)){location.replace(LM[p]);return}
/* 사이트 전체(11-29 사용자 지시): 사진 캡션은 화면에서 빼고 alt만 유지 / 빈 alt 채우기 / '벨리데이션' 오탈자 */
function glob(){if(!document.getElementById("tt-cap-css")){var cs=document.createElement("style");cs.id="tt-cap-css";cs.textContent=".image-tool__caption,.cdx-input.image-tool__caption,main figcaption,.cal-equip__cap,.val-hw__cap,.t-locph figcaption{display:none!important}";(document.head||document.documentElement).appendChild(cs)}
[].forEach.call(document.querySelectorAll(".val-floater__text"),function(e){if(e.textContent.indexOf("벨리")>-1)e.textContent=e.textContent.replace(/벨리/g,"밸리")});
var h1=document.querySelector("h1.pview-info__title,.pview-info__title,h1");var pn=h1?h1.textContent.replace(/\s+/g," ").trim():"",n=0;
var SA={};[].forEach.call(document.querySelectorAll("img[alt]"),function(i){var a=i.getAttribute("alt");if(a&&a.trim())SA[i.getAttribute("src")]=a});
[].forEach.call(document.querySelectorAll("img"),function(i){var a=i.getAttribute("alt");if(a&&a.trim())return;var w=i.getAttribute("width")||i.naturalWidth||0;if(w&&w<48)return;if(i.closest("header,footer,nav,.gnb,.mega"))return;if(window.__TESSOL_ZR&&(/\/assets\/images\//.test(i.getAttribute("src")||"")||(/^\/products\//.test(location.pathname)&&i.closest("[class*=tessol-hero]"))))return;
var t="",rc=i.closest("a.tt-rc,a.t-card");if(rc){var tt=rc.querySelector(".tt-rc__tt,.t-tt");t=tt?tt.textContent.trim():""}
if(!t){var it=i.closest(".image-tool");var cp=it&&it.querySelector(".image-tool__caption");if(cp)t=cp.textContent.trim()}
if(!t&&pn&&i.closest(".page-product-view,.pview,[class*=pview]")&&/\/uploads\/shop\//.test(i.src))t=pn+" 제품 사진"+(++n>1?" "+n:"");
if(!t){var sb=i.parentNode&&i.parentNode.querySelector("img[alt]:not([alt=''])");if(sb)t=sb.getAttribute("alt")}
if(!t&&SA[i.getAttribute("src")])t=SA[i.getAttribute("src")];
if(!t){var cd=i.closest("a,li,article");var hh=cd&&cd.querySelector("h2,h3,h4,[class*=__name],[class*=__title]");if(hh&&!hh.contains(i))t=hh.textContent.replace(/\s+/g," ").trim().slice(0,90)}
if(!t){var fg=i.closest("a[title]");if(fg)t=fg.getAttribute("title")}
if(t)i.setAttribute("alt",t)})}
var gT;function gg(){try{glob()}catch(e){}}gg();var gM=null;function gw(){if(!window.MutationObserver||gM)return;gM=new MutationObserver(function(ms){for(var k=0;k<ms.length;k++)for(var j=0;j<ms[k].addedNodes.length;j++){var x=ms[k].addedNodes[j];if(x.nodeName==="IMG"||(x.querySelector&&x.querySelector("img"))){clearTimeout(gT);gT=setTimeout(gg,200);return}}});gM.observe(document.documentElement,{childList:true,subtree:true});setTimeout(function(){gM.disconnect();gM=null},12000)}gw();document.addEventListener("hah:content-swapped",function(){gg();gw()});if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",gg);window.addEventListener("load",function(){gg();setTimeout(gg,1500);setTimeout(gg,4000)});
if(!/^\/(cal|val)(\/|$)/.test(p))return;
var c=""
+"@media (min-width:768px){.cal-solution__inner{box-sizing:border-box!important;max-width:1440px!important;padding-left:clamp(24px,4.17vw,60px)!important;padding-right:clamp(24px,4.17vw,60px)!important}}"
+"@media (min-width:1140px){.cal-org__row--division{width:auto!important;max-width:100%!important;gap:20px!important;justify-content:center!important}.cal-org__row--division>.cal-org__card{flex:0 0 260px!important;width:260px!important;min-width:0!important}.cal-org__bridge--division{width:840px!important;max-width:840px!important;margin-left:auto!important;margin-right:auto!important}}"
+"@media (max-width:1139px){.cal-org__row{flex-direction:column!important;align-items:stretch!important;width:auto!important;max-width:560px!important;margin-left:auto!important;margin-right:auto!important;gap:16px!important}.cal-org__row>.cal-org__card{flex:none!important;width:auto!important;max-width:none!important}.cal-org__bridge{width:1px!important;min-width:0!important;margin-left:auto!important;margin-right:auto!important}.cal-org__bridge::after,.cal-org__bridge>*{display:none!important}}";
c+=".val-csv__table thead th:first-child{width:112px!important}.val-csv__table th,.val-csv__table td{word-break:keep-all!important;overflow-wrap:break-word!important;border-left:0!important;border-right:0!important;border-color:#dde3ea!important}.val-csv__table thead th{background:#eef2f6!important;color:#0e1a24!important;font-weight:700!important}.val-csv__table tbody th{white-space:normal!important;padding-right:12px!important;background:#fff!important;color:#0e1a24!important;font-weight:700!important}";
/* 하위 페이지 본문 문단의 강제 줄바꿈 때문에 한두 낱말만 다음 줄로 떨어지는 문제: 문단 안 br은 자연 줄바꿈으로 */
if(/^\/(cal|val)\/./.test(p))c+="main :is(p,li,td,dd):not([class*=hero]):not([class*=title]) br{display:none!important}";
c+=".cal-manage__logo{display:none!important}";
/* 밸 메인 솔루션 카드가 아래 카드에 덮여 첫 카드 설명·버튼이 가려지는 문제(11-29) */
c+=".val-solution__card+.val-solution__card{margin-top:0!important}.val-solution__card{transform:none!important}";
/* 모바일 오른쪽 떠 있는 버튼이 본문 글자를 가리는 문제(11-29): 상담 버튼 하나만, 아이콘만, 맨 위로 버튼 바로 위에 */
c+="@media (max-width:767px){.cal-floater__item:not(:first-child),.val-floater__item:not(:first-child),.cal-floater__text,.val-floater__text{display:none!important}.cal-floater,.val-floater{top:auto!important;bottom:12px!important;right:64px!important;left:auto!important;width:auto!important;height:auto!important}.cal-floater__link,.val-floater__link{width:44px!important;height:44px!important;min-width:0!important;padding:0!important;display:flex!important;align-items:center!important;justify-content:center!important;border-radius:0!important}}";
function vsol(){var d=document.querySelector(".val-solution__card--dark .val-solution__card-desc");if(d&&/^위험도에 기반하여 시스템의 주요 기능/.test(d.textContent.trim()))d.innerHTML="설비가 요구사항대로 설계·설치되었는지, 운전 범위 안에서<br>의도한 성능을 꾸준히 내는지 DQ부터 PQ까지 단계별로 검증합니다."}
if(/^\/val$/.test(p)){vsol();document.addEventListener("DOMContentLoaded",vsol);window.addEventListener("load",function(){vsol();setTimeout(vsol,1500)})}
function add(){if(!document.getElementById("tt-mfix-css")){var s=document.createElement("style");s.id="tt-mfix-css";s.textContent=c;(document.head||document.documentElement).appendChild(s)}
/* 모바일에서 줄바꿈(br)을 숨길 때 앞뒤 낱말이 붙는 문제: br 앞에 공백을 넣음 / '무료' 문구 제거(작성 지침) */
[].forEach.call(document.querySelectorAll("main br"),function(br){var a=br.previousSibling,b=br.nextSibling;if(a&&b&&a.nodeType===3&&/\S$/.test(a.textContent)&&(b.nodeType!==3||/^\S/.test(b.textContent)))a.textContent+=" "});
var tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;while((n=tw.nextNode()))if(n.textContent.indexOf("무료")>-1&&!/SCRIPT|STYLE/.test(n.parentNode.nodeName))n.textContent=n.textContent.replace(/\s*무료\s*(견적|상담)/g," $1").replace(/^ /,"");
[].forEach.call(document.querySelectorAll('a[href]'),function(a){var h=a.getAttribute("href").replace(/^https?:\/\/(www\.)?tessol\.com/,"").replace(/\/+$/,"");if(LM[h])a.setAttribute("href",LM[h])})}
add();if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",add);window.addEventListener("load",add)})();

/* 기술 위키: /wiki 주소에서 tessol-wiki.min.js를 같은 경로에서 불러옵니다(2026-12-05). */
(function () { var c = document.currentScript, src = c && c.src; if (!src || window.__TESSOL_WIKI_LD) return; window.__TESSOL_WIKI_LD = 1; var done = false; function go() { if (done || !/^\/wiki(\/|$)/.test(location.pathname)) return; done = true; /* 12-06: jsDelivr 50MB 초과로 새 커밋 파일이 403 나는 일이 있어 확인된 커밋에 고정 */var u = 'https://gcore.jsdelivr.net/gh/ehdtlsdlek320-dot/tessol-tools@dfd9e3954e1192f58c3a51d6b92a39d2397831c7/tessol-wiki.min.js', H = ['', 'fastly.', 'gcore.'], t = 0; (function ld() { var s = document.createElement('script'); s.src = t ? u.replace('//cdn.jsdelivr.net/', '//' + H[t] + 'jsdelivr.net/') : u; s.onerror = function () { if (++t < H.length) setTimeout(ld, 400); }; (document.body || document.head).appendChild(s); })(); } go(); document.addEventListener('DOMContentLoaded', go); document.addEventListener('hah:content-swapped', go); })();

/* 견적 문의 '찾아오신 경로'(2026-12-06): 산업별 솔루션에서 고른 산업군·용도와 이번 방문의 유입처·본 페이지를 견적 문의 내용 끝에 붙입니다.
   - 산업별 솔루션 화면에서 고른 내용은 localStorage tessol_pf(24시간)에 적고, 방문 기록(t.js의 tessol_jr)에도 한 줄 남겨 Move 유입 분석에서도 보이게 합니다.
   - 문의 폼(iframe, inquiry/embed.js)이 받는 o 값의 p(제품 | 모델 | 주소)의 주소 뒤에 줄을 덧붙이는 방식이라 폼 쪽은 고치지 않습니다. 상세 보기→상품 상세→견적 문의로 가도 localStorage에서 읽으므로 빠지지 않습니다. */
(function () {
  if (window.__TESSOL_ROUTE) return; window.__TESSOL_ROUTE = 1;
  var LS = window.localStorage, PFK = 'tessol_pf', DAY = 864e5;
  function rd(k) { try { return JSON.parse(LS.getItem(k) || 'null'); } catch (e) { return null; } }
  function wr(k, v) { try { LS.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function tx(e) { return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function nb(s) { return String(s || '').replace(/\s*\|\s*/g, ' / '); }

  /* GA4: GTM이 넣은 Google 태그(G-52K0YW8T0M)가 dataLayer의 gtag 명령을 그대로 처리합니다(GTM 수정 없이). 맞춤 측정기준 finder_industry·finder_use·finder_product */
  function ga(ev, p) { try { var dl = window.dataLayer = window.dataLayer || []; p = p || {}; p.send_to = 'G-52K0YW8T0M'; (function () { dl.push(arguments); })('event', ev, p); } catch (e) {} }
  function gp(o, x) { x = x || {}; x.finder_industry = String(o.ind || '').slice(0, 100); x.finder_use = String((o.picks || []).join(' > ') || '(용도 선택 전)').slice(0, 100); return x; }
  var sentSel = {};

  /* 1) 산업별 솔루션: 왼쪽 '고른 내용'을 읽어 저장 */
  function snap(clk) {
    var st = document.querySelector('.pf-stage'); if (!st) return;
    var ind = tx(st.querySelector('.pf-side__t')); if (!ind) return;
    var picks = [].map.call(st.querySelectorAll('.pf-side__r b'), tx).filter(Boolean);
    var o = rd(PFK) || {}, h = new URLSearchParams(location.search).get('q') || location.hash.replace(/^#/, '');
    try { h = decodeURIComponent(h); } catch (e) {}
    var same = o.ind === ind && (o.picks || []).join('|') === picks.join('|');
    o = same ? o : { ind: ind, picks: picks };
    o.h = h; o.t = Date.now(); o.res = st.querySelectorAll('.pf-list > .pf-it').length || 0;
    if (clk) { o.pick = clk.n; o.rank = clk.r; o.act = clk.a; }
    wr(PFK, o);
    if (o.res && !clk) { var sk = o.ind + '|' + (o.picks || []).join('|'); if (!sentSel[sk]) { sentSel[sk] = 1; ga('finder_select', gp(o, { finder_results: o.res })); } }
    if (clk && clk.n) ga('finder_click', gp(o, { finder_product: String(clk.n).slice(0, 100), finder_rank: clk.r, finder_action: clk.a === '견적 문의' ? 'quote' : 'detail' }));
    /* 방문 기록에도 한 줄(같은 조건이면 고쳐 씀) */
    var j = rd('tessol_jr'); if (!j || j.v !== 2 || !j.p) return;
    var pg = ('/guide/product-finder#' + h).slice(0, 120), ttl = ('산업별 솔루션: ' + [ind].concat(picks).join(' > ')).slice(0, 80), sec = Math.floor(Date.now() / 1000), last = j.p[j.p.length - 1];
    if (last && /^\/guide\/product-finder/.test(last[0]) && sec - last[2] < 1800) { last[0] = pg; last[1] = ttl; }
    else { j.p.push([pg, ttl, sec, j.n]); if (j.p.length > 30) j.p.splice(0, j.p.length - 30); }
    wr('tessol_jr', j);
  }
  function onPF() { return /^\/guide\/product-finder/.test(location.pathname); }
  {
    var lastSig = '';
    /* 12-27: 산업별 솔루션 페이지에서만 타이머를 켬(다른 페이지에서는 반복 실행 없음) */
    var pfIv = 0, pfArm = function () { if (pfIv || !onPF()) return; pfIv = setInterval(function () { if (!onPF()) { clearInterval(pfIv); pfIv = 0; return; } var s = location.hash + '|' + tx(document.querySelector('.pf-side')).slice(0, 200); if (s !== lastSig) { lastSig = s; snap(); } }, 800); };
    pfArm(); document.addEventListener('hah:content-swapped', pfArm);
    document.addEventListener('click', function (e) {
      if (!onPF()) return; var a = e.target && e.target.closest && e.target.closest('.pf-stage a'); if (!a) return;
      var it = a.closest('.pf-it'), r = 0;
      if (it) { var all = [].slice.call(document.querySelectorAll('.pf-list > .pf-it')); r = all.indexOf(it) + 1; }
      snap({ n: it ? tx(it.querySelector('.pf-nm')) : '', r: r, a: /support\/quote/.test(a.getAttribute('href') || '') ? '견적 문의' : it ? '상세 보기' : '' });
    }, true);
  }

  /* 2) 견적 문의 폼에 넣을 글 */
  function src(t) {
    if (!t) return '';
    var r = String(t.r || '').toLowerCase(), h = r.split('/')[0], k = t.k || t.ut || '', s = '', us = String(t.us || '').toLowerCase(), um = String(t.um || '').toLowerCase();
    var N = { google: '구글', naver: '네이버', daum: '다음', kakao: '카카오', bing: 'Bing', facebook: '페이스북', instagram: '인스타그램', youtube: '유튜브', linkedin: '링크드인' };
    if (us && /cpc|ppc|paid|ad/.test(um)) s = (N[us] || t.us) + ' 광고';
    else if (us) s = '캠페인 ' + t.us + (t.uc ? '(' + t.uc + ')' : '');
    else if (!h) s = '직접 방문(주소 입력·즐겨찾기 등)';
    else if (/(^|\.)google\./.test(h)) s = '구글 검색';
    else if (/blog\.naver|cafe\.naver/.test(h)) s = '네이버 ' + (/blog/.test(h) ? '블로그' : '카페');
    else if (/naver\.com$/.test(h)) s = '네이버 검색';
    else if (/daum\.net$/.test(h)) s = '다음 검색';
    else if (/bing\.com$/.test(h)) s = 'Bing 검색';
    else if (/chatgpt\.com|openai\.com/.test(h)) s = 'ChatGPT';
    else if (/perplexity/.test(h)) s = 'Perplexity';
    else if (/gemini\.google|bard\.google/.test(h)) s = 'Gemini';
    else if (/youtube\.com|youtu\.be/.test(h)) s = '유튜브';
    else if (/tessol\.com$/.test(h)) s = '테솔 ' + (/^(old|cal|val)\./.test(h) ? h.split('.')[0] + ' 사이트' : '사이트');
    else s = '다른 사이트(' + h + ')';
    if (k) s += ' "' + String(k).slice(0, 40) + '"';
    return s;
  }
  function route(nm) {
    var L = [], j = rd('tessol_jr'), pf = rd(PFK), now = Date.now();
    if (j && j.v === 2) {
      var t = (j.t || [])[(j.t || []).length - 1], s = src(t);
      if (s) L.push('들어온 곳: ' + s);
    }
    if (pf && pf.ind && now - (pf.t || 0) < DAY) {
      L.push('산업별 솔루션: ' + [pf.ind].concat(pf.picks || []).join(' > '));
      if (pf.pick) L.push(pf.pick === nm && pf.res ? '추천 결과 ' + pf.res + '개 중 ' + pf.rank + '번째 제품에서 ' + (pf.act || '상세 보기') + '를 눌러 들어옴' : '추천 결과에서 고른 제품: ' + pf.pick + (pf.res ? '(추천 ' + pf.res + '개 중 ' + pf.rank + '번째)' : ''));
    }
    if (j && j.v === 2 && j.p) {
      var seen = [], rows = j.p.filter(function (x) { return x[3] === j.n && !/^\/support\/quote/.test(x[0]); });
      rows.forEach(function (x) { var n = /^\/guide\/product-finder/.test(x[0]) ? '산업별 솔루션' : x[0] === '/' ? '메인' : String(x[1] || x[0]).split(/\s+[|·]\s+/)[0].trim(); if (n.length >= 30) n += '…'; if (n && seen[seen.length - 1] !== n) seen.push(n); });
      if (seen.length) L.push('둘러본 페이지: ' + (seen.length > 6 ? '… → ' : '') + seen.slice(-6).join(' → '));
    }
    return L.length ? '[찾아오신 경로 · 자동 기록]\n' + nb(L.join('\n')) : '';
  }

  /* 3) 문의 폼 iframe의 o 값에 덧붙임(폼이 열리기 전 한 번만) */
  var T0 = Date.now();
  function patch(f) {
    if (f.__tr) return; f.__tr = 1;
    var u, o; try { u = new URL(f.src); o = JSON.parse(u.searchParams.get('o') || 'null'); } catch (e) { return; }
    if (!o || o.tr || u.searchParams.get('div')) return;
    var pg; try { pg = new URL(o.page || location.href); } catch (e) { return; }
    var p = pg.searchParams.get('p'), pf = rd(PFK), base;
    if (p) base = p; else if (typeof o.qp === 'string' && o.qp) base = o.qp;
    else if (pg.searchParams.get('cfg')) return;
    else if (pf && pf.ind && Date.now() - (pf.t || 0) < DAY) base = '산업별 솔루션 추천 제품 |  | /guide/product-finder' + (pf.h ? '#' + pf.h : '');
    else return;
    var b = base.split(' | '), add = route(b[0]); if (!add) return;
    if (!(b[2] && b[2].charAt(0) === '/')) { b[1] = b[1] || ''; b[2] = '/support/quote'; }
    b[2] = b[2] + '\n\n' + add;
    var v = b.slice(0, 3).join(' | ');
    if (p) { pg.searchParams.set('p', v); o.page = pg.href; } else o.qp = v;
    o.tr = 1;
    if (pf && pf.ind && Date.now() - (pf.t || 0) < DAY) o.pf = { ind: String(pf.ind).slice(0, 100), use: String((pf.picks || []).join(' > ')).slice(0, 160), pick: String(pf.pick || '').slice(0, 160), rank: pf.rank || 0, res: pf.res || 0, act: String(pf.act || '').slice(0, 20), h: String(pf.h || '').slice(0, 80), at: Math.floor((pf.t || 0) / 1000) };
    u.searchParams.set('o', JSON.stringify(o));
    f.src = u.href;
  }
  /* 문의 접수 완료(폼이 보내는 tessol-inquiry-done) → 산업별 솔루션을 거친 문의면 GA4 finder_lead */
  window.addEventListener('message', function (e) {
    if (!e.data || e.data.type !== 'tessol-inquiry-done' || !/workers\.dev$|tessol\.com$/.test(String(e.origin).replace(/^https?:\/\//, ''))) return;
    var pf = rd(PFK); if (!pf || !pf.ind || Date.now() - (pf.t || 0) > DAY) return;
    ga('finder_lead', gp(pf, { finder_product: String(pf.pick || '').slice(0, 100) }));
  });
  function scan() { [].forEach.call(document.querySelectorAll('iframe[src*="/inquiry/?"]'), patch); }
  var mo = null, mt = 0;
  function watch() {
    if (!document.getElementById('tessol-inquiry') && !/^\/support\/quote/.test(location.pathname)) return;
    scan();
    if (!mo) { mo = new MutationObserver(scan); mo.observe(document.documentElement, { childList: true, subtree: true }); }
    clearTimeout(mt); mt = setTimeout(function () { if (mo) mo.disconnect(); mo = null; }, 20000);
  }
  /* 사이트가 페이지를 통째로 다시 읽지 않고 본문만 바꾸는 이동(hah:content-swapped)에도 다시 확인 */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();
  document.addEventListener('hah:content-swapped', watch); window.addEventListener('popstate', function () { setTimeout(watch, 300); });
})();

/* 12-06 상세 표 세로 길이 줄이기(tq3): 지금 디자인(색·테두리·글자)은 그대로 두고 여백·빈 열·PC 2열·휴대폰 한 줄 배치만 바꿈. 제품 상세(.pview-info) 본문 표만 */
(function(){
if(window.__TQ3)return;window.__TQ3=1;
var S='html body :is(#sit_inf,.editorjs-content).editorjs-content--sections table.editorjs-table.tq.tq.tq';
var css=[
S+' :is(th,td){padding-top:.62rem!important;padding-bottom:.62rem!important;line-height:1.5!important}',
S+'.tq-mc :is(th,td){padding-left:.9rem!important;padding-right:.9rem!important}',
S+' .tq-d{opacity:.45;margin:0 .3em}',
/* PC: 짧은 항목은 2열로 나란히 */
'@media (min-width:1024px){'+S+'.tq-2{display:block;width:100%!important}'+S+'.tq-2>tbody{display:grid;grid-template-columns:1fr 1fr;grid-auto-flow:row dense}'+S+'.tq-2 tr{display:grid;grid-template-columns:34% 1fr}'+S+'.tq-2 tr.tq-w{grid-template-columns:17% 1fr}'+S+'.tq-2 tr>*{display:block;width:auto!important}'+S+'.tq-2 tr.tq-r>:first-child{box-shadow:none!important;padding-left:1.5rem!important}'+S+'.tq-2 tr.tq-l>:last-child{box-shadow:none}}',
'@media (max-width:1023px){'+S+' tr{grid-row:auto!important;grid-column:auto!important}}',
/* 휴대폰: 행마다 카드 대신 '항목 | 값' 한 줄 */
'@media (max-width:767px){'+S+' tr{padding:0!important;margin:0!important}'+S+':not(.tq-mc){width:100%!important;max-width:100%!important}'+S+':not(.tq-mc) tr>*{min-width:0!important;overflow-wrap:anywhere}'+S+':not(.tq-mc):not(.tq-txt) tr{display:grid!important;grid-template-columns:34% 1fr;align-items:stretch}'+S+':not(.tq-mc):not(.tq-txt) tr>*{display:block!important;width:auto!important;margin:0!important;padding:.6rem .7rem!important;font-size:.9375rem!important}'+S+':not(.tq-mc):not(.tq-txt) td::before{content:none!important}'+S+'.tq-long:not(.tq-mc):not(.tq-txt) tr{grid-template-columns:1fr}'+S+'.tq-long:not(.tq-mc):not(.tq-txt) tr>:first-child{padding-bottom:.2rem!important}'+S+'.tq-long:not(.tq-mc):not(.tq-txt) tr>:not(:first-child){padding-top:.15rem!important}'+S+'.tq-long tr.tq-h{display:none!important}'+
 S+'.tq-txt tr>*{padding:.45rem .8rem!important;margin:0!important}'+S+'.tq-txt tr>:first-child{padding-top:.7rem!important}'+S+'.tq-txt tr>:last-child{padding-bottom:.7rem!important}'+S+'.tq-txt td::before{margin-bottom:0!important}'+
 S+'.tq-mc{display:table!important;width:max-content!important;min-width:100%!important}'+S+'.tq-mc>tbody{display:table-row-group!important}'+S+'.tq-mc tr{display:table-row!important}'+S+'.tq-mc tr>*{display:table-cell!important;margin:0!important;min-width:6.5em;font-size:.9375rem!important}'+S+'.tq-mc tr.tq-h>*{white-space:nowrap}'+S+'.tq-mc td::before{content:none!important}'+S+'.tq-mc tr>:first-child{position:sticky;left:0;z-index:1}'+S+'.tq-mc td:first-child{background:#fff!important}'+'html body .tq-sc{overflow-x:auto;-webkit-overflow-scrolling:touch}}',
S+'.tq.tq .tq-x{display:none!important}'
].join('\n');
if(!document.getElementById('tq3-css')){var st=document.createElement('style');st.id='tq3-css';st.textContent=css;document.head.appendChild(st)}
function tx(c){return (c.textContent||'').replace(/[⁠⁣\s]+/g,' ').trim()}
function run(t){
 if(t.classList.contains('tq')||t.closest('.t2')||!t.closest('.pview-info')||!t.rows.length)return;
 var rows=[].slice.call(t.rows),nc=0;rows.forEach(function(r){nc=Math.max(nc,r.cells.length)});
 var used=[];for(var c=0;c<nc;c++){used[c]=rows.some(function(r,i){return i>0&&r.cells[c]&&tx(r.cells[c])})}
 rows.forEach(function(r){[].forEach.call(r.cells,function(x,i){if(!used[i])x.classList.add('tq-x')})});
 var real=used.filter(Boolean).length;
 var hr=rows[0].querySelector('th')&&!rows[0].querySelector('td')?rows[0]:null;if(hr)hr.classList.add('tq-h');
 t.classList.add('tq');
 rows.forEach(function(r){if(r!==hr&&!tx(r))r.classList.add('tq-x')});
 var body=rows.filter(function(r){return r!==hr&&!r.classList.contains('tq-x')});
 if(real>2){var L=0,N=0;body.forEach(function(r){[].forEach.call(r.cells,function(x,i){if(i&&used[i]){L+=tx(x).length;N++}})});
  if(N&&L/N>24){t.classList.add('tq-txt');return}
  t.classList.add('tq-mc');var p=t.parentNode;if(!p.classList.contains('tq-sc')&&!p.classList.contains('t-tscroll')){var w=document.createElement('div');w.className='tq-sc';p.insertBefore(w,t);w.appendChild(t)}else p.classList.add('tq-sc');return}
 var lab=function(r){return tx(r.cells[0]||r)},val=function(r){return r.cells[1]?tx(r.cells[1]):''};
 var isS=function(r){return val(r).length<=40&&lab(r).length<=20};
 if(body.filter(function(r){return val(r).length>60}).length>body.length*.5||(hr&&/^(기능|특징|핵심|함께|구성품)/.test(tx(hr.cells[0]))))t.classList.add('tq-long');
 var sh=body.filter(isS).length;
 if(t.classList.contains('tq-long')||body.length<6||sh<6||sh<body.length*.6)return;
 /* PC 2열: 원래 순서대로 짧은 항목 두 개씩 한 줄, 긴 항목은 한 줄 전체 */
 t.classList.add('tq-2');var tb=t.tBodies[0],line=1,col=0;
 if(hr){hr.style.gridColumn='1/-1';hr.classList.add('tq-w')}
 body.forEach(function(r){tb.appendChild(r);if(isS(r))r.classList.add('tq-s1');else{r.style.gridColumn='1/-1';r.classList.add('tq-w')}});
 /* 왼쪽·오른쪽 표시: 화면 배치 뒤 위치로 판단 */
 requestAnimationFrame(function(){var x0=tb.getBoundingClientRect().left;body.forEach(function(r){if(r.classList.contains('tq-s1'))r.classList.add(r.getBoundingClientRect().left-x0>20?'tq-r':'tq-l')})});
}
function all(){document.querySelectorAll('.editorjs-content--sections table.editorjs-table').forEach(function(t){try{run(t)}catch(e){}})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',all);else all();setTimeout(all,1500);window.addEventListener('load',all);document.addEventListener('hah:content-swapped',function(){setTimeout(all,80);setTimeout(all,1500)});
})();

/* 제품 비교표: 상품 상세(/products/대/중/키)에서 tessol-compare.min.js를 같은 경로에서 불러오고, 표 데이터는 cmp/<키>.json(2026-12-06). */
(function () { var c = document.currentScript, src = (c && c.src || '').replace(/@[0-9a-f]{7,40}\//,'@'+(window.__TT_DATA||'2ae83241c718b2c4911e998c1745945e5f27b561')+'/'); if (!src || window.__TESSOL_CMP_LD) return; window.__TESSOL_CMP_LD = 1; var done = false, CK = '+1ZG+1xb+8C4+8Pe+8Vx+8oq+AJz+ApJ+BGL+CQk+IEi+Jom+PJr+RgR+RkY+U2o+Uwn+Xhd+gxl+k/i+k5P+kZw+kgD+ky8+lF1+lYu+lfB+maO+mm0+mtH+pqa+sr5/1c+/1jR/1pk/1v3/292/8p9/Cae/Ivt/T/j/T6J/TMZ/UJT/bTM/crc/fmH/iQ4/k5A/pnO/qXv/w+P/yUl0+7c01O8035M03sm0Apa0BVM0Bpn0Cf20II20IPJ0Ibv0Key0L650Lpf0QBe0ReX0Sge0Smx0dRi0dX10gbm0n1n0nvU0q+t0qjk0s3T0s9m0sxA0t8k0tD50tdF0uC30vxJ0wU50wW713OM16Oy1B1n1B761BWI1Bcb1Bu+1BvU1C6w1CCN1DLv1FYm1Mj41PyR1YzY1aYY1aer1oTQ1oZj1pDG1rUt1sSX1szP20Gw20ND24G+2B+o2Ecz2I0L2Ipt2It42JTq2PIY2dzd2eao2gBT2gnF2v9Q2yMN32WW32m/333s33rG33xZ34Kl37Ko39F03CI43DxB3GJU3J703KEf3NVq3R5R3Z+p3ZTA3a1x3a8E3bCX3dO53eHk3eN33eUK3ead3iVe3l1h3lio3lo73lvO3mOt3onU3p7u3qCB3qIU4+6Z4+ng4/NS41sn46Vo49Wm4Bdf4Dkt4H6B4HnI4Htb4Hzu4IDo4IM64ITN4KdB4SAA4SGT4Sly4SsF4a5v4aaQ4agj4atJ4azc4bAC4bGV4bfh4ddX4pVy4t/94uBR55pB58Zo5AF95AX95Bup5C6N5GfU5Gr65TvH5WQt5X0M5X6f5Y5d5YNY5YTr5YZ+5YgR5YzK5cVP5mo65oo15oqx5pnd5t8A5uCT5uhy5uoF6//R61BR61MH6DW96E/l6GCM6H/k6HFU6IrU6Rjp6SZ/6Yhx6d1o6d776dvf6eIh6eO06o9l6tmv6wjN76ke774C77Sr77hQ78C278JJ79Oa79ol7Bcr7DYE7EvX7F297GH67H237Hwk7JdM7Lzh7Q6D7QwT7Ua/7V527Vhz7WEV7Ym+7eB97g2D7h1B7h7U7hMG7hYs7huu7iBn7iH67iON7j517jNw7jUD7jzi7uI37xqP7zO484mX85/D868y891r89Jm89P589WM89cf89iy89pF89vY8Cej8MBY8N9w8OSN8QC38RwU8TkB8UdI8Ujb8VC68VJN8aqM8awf8e3S8e9l8eRg8eXz8fEn8fLy8fSF8fWm8n2/8nkG8nws8p5A8qlF8uha8ztP9/iS98aP9IiA9VzL9XAn9hHR9o0F9uY/9vRa9w1/9wjG9wpZ9wvs9x099x9L9xgF9xuqAIx5ALtQAMAJAMEZAMUwAMbDAOgaAbzfAdR8AdYPAeNNAnqwApVfAvWeAvryAvvqAzUbB+XvB6mVB9wXBBdKBP7NBPPIBPVbBQGoBUIRBVvzBWVPBf2gBfO1Bl6bBlWLBnajBpeVBphlBti3BwhnC+oUC+unC0qwC1wqC5hRC7uoCBCeCDD5CN+7CN4oCOYHCOeaCOktCdf8CjuSCkTFCoIECoOXCwpQD/55D1i6D1pND587D6LlDD3ODE0CDE6VDEOQDEncDEtvDFNODFThDTL9Dr2eDtILDuFLDuLeDyJpDyvbDzCUDzInDzO6DzVNE4atE6a1E70bEGOxEKtnELCBEN3PENkWENw8EP1eETgHEYSjEZRhEafwEeRGEgxXElFYElMzEtkDEvXREwh9EzxaF0DlF0J4F0QLF0WeF0cxF0jEF0pXF3XWF3fjF43tF4YOF4ehF4k0F7W5FFHRFFoKFFudFMkuFN/gFOFzFOlSFWOhFXlyFb1aFbtKFd8AFkvXFlILFwFwFwZDFzolG/btGGZ3GJ7nGMXMGPK2GUltGcduGdG1GdwDGe/6GekEGrgjGrtJGvxLH/CDH/L3H01rH2jgHHTuHIiAHJRBHLSYHMQQHMWjHMjJHMpcHMvvHNoaHNutHXUhHZZmHhjUHl4kHvcdI1/yI2GFI2MYI2SrI2Y+I2fRI2lkI2r3I5DOIE5+IEtYIEzrIFARIFZdILFDIM3dIWbiIYFiIYV9IaCFIbsUIbynIes0IgAjIgy7IhMHIhSaIoitJ6JwJ6KuJ79uJA14JCFWJD6jJI9mJLj9JMDoJMsbJaLiJaTWJjlzJmSmJpNbJpaBJpwRJrYpJrdqJre8JrlPK+5hK+NcK+TvK+aCK+gVK+zOK0DEK0JXK0PqK0V9K1EMK90QK96jKBTnKGq5KIcIKIibKJB6KJINKQdsKVnEKVrcKVrpKVx8KX8cKXAFKXScKXpjKYJCKYVoKYb7KZxxKjqcKtmBKu1+Kx1DKy9zKz2eKz8xL38lL4C/L9GqLKR+LKYRLKk3LOFeLP6FLZnTLbN9LeHVLfCKLgW8LgdPLgjiLj47LkozLkvGLl0XLlOlLupvLvuFM+zxM127M12YM18rM2WaM2cKM2idM4L2M4SJM4rVM87yM8BxM8GCMAl0MIfSMJnAMNJWMNPpMNV8MOuyMREUMd9AMeJmMecfMg9RMj31MlCxMorbMu6zMvBGMwiUMxJ0MyIZN/lJN8o/N93XNGc/NHRzNJ13NLHmNR6SNT6bNXo1NXsfNZRYNmU3NsGmNsZfNvlWNwgfNwkUNxS6NzdzNzwsO33MO39fO3eAO3kTO3qmO3w5O48dO5QnOHinOIN2OJ6AOKATOKfyOKmFOL2gOSSEOVEwOW2nOWjuOWwUOdu4Og4nOgfbOgluOgsBOgyUOk6YOnAKOoIjOpOyOstoOsz7Ott1P0NhP9vmPJ5GPW2nPWUaPZc+PZwGPb/pPb5WPbswPbzDPc+nPc4UPcF8PcMPPcSiPcY1PegdPkOwPnmtPpQPPrmePrsxPtXoPuPEPx0lPxoUPyG1Q12LQ1v4Q2b9Q4CNQ9e2Q9jRQ9pkQ9qZQA/VQAfyQAmFQAscQBSOQCpmQOFcQPBoQPH7QR1uQWk0QZ7xQhNyQoqFQpSoQpY7Qr5RQsm5QstMR0aJRCcORCihRJRGRMrrRNqQRNwjROLVRV/xRV5eRVTsRVZ/RVs4RVzLRWGERWLBRWMXRWSqRWY9RY6QRYRSRclcRdoKRleERr6mRsA5RuC/S0XgS1RKS4sZS55HS5GcS5MvS5y0S9M2S9guSDJsSJXkSJaWSJfkSNMrSNsKSNydSPi6SROlSTXwSTeDSU2NSUSjSUTDSUWuSUdBSUjUSUpnSUv6Sa+XSaxxSie+SnXlSpifSrATSrTMT+DXT/M4T/mET47wT7f7TMz4TNTXTPN/TPUSTRelTY2UTgL2TgNETgSJTgYcTlZvTof4TpX0TpeHTqRATvakU8/iU85PU8ZwU8gDU8mWU8y8U9F1U9VAU9lUU9rnUAngUAtzUHbDUIA1ULtWULzpUTjxUUKdUgX8Ugk1UkBhUtAHUv0TUv6mUvuAUwHMUwNfUwTyUwaFUx0JUxGKUxMdUy/tUy5aUyZ7UygOUys0UyzHV2SlV2b/V5P8V5WPV7KfV882V8wQV9DJVDwzVEDsVQ8eVRtGVWQcVd0/VhGfVhMyVhTFVhzmViAMViGfVlGRW+WtW2/qW25XW2AsW2G/W2gLW2meW2sxW2zEW3F9W83PW8w8WF0nWFPeWQyyWRFrWRYkWRZKWRe3Wg4UWjtoWkTaWkZtWmU9WmcNWn4MWnzuWo/iWo5PWoy8WpF1WpbcWphvWzGuWzNBWzTUWzUMX0jlXB+dXB4KXBSYXBYrXBrkXCaJXHJzXHSEXL+4XMA8XQCoXQI7XQoaXaogXb0JXcIpXmH3XnwvXqhRXvgCXyYwY0ROY3jpY8tSYMuTYNN2YPFbYPk6YQ29YRGXYSgxYZGUYjBQYjGmYjM5YjTMYkbPYr1CYr7VYrPQYvOgYvz+Yw/9YwCTYwT4YwoFYwsIYwybYx60YxR6YxhoYxuOYyBHZ06eZ20qZ7kYZJq7ZKxyZL15ZP0HZWy8ZX0KZX6dZXUrZXnkZcUeZcWrZcpkZjN8ZlIkZlO3Zse9ZuwtZv6JZy0EZy6XZynea49maCUtaLQ3aLXeaLdxaLkEaLqXaO/6aO5naOaIaOgbaPGNaQ+BaQ3uaQeiaQk1aQrIaQxbaREUaRKnaU9SaVDlaVbraVh+aY/FaYezag9ValmDapoxb/hMb05Lb1Yqb1e9b1yVb25Db77ubDDhbDw/bF6lbTWbbV9fbeXQbkj8bl6Xc0MJc4cmc6/Tc7VPc81ccBPucFhWcIWmcJ8zcM5PcMy8cNLacOFwcV3kcZAIcZfncZl6cZsNcbTecbbocbh7ccHtcfNscgMZcop7cowOcpEyd/KEd5Dld9T6dB10dE1GdH/SdHZgdI9JdOmGdRrZdVNAdVyydb2kdb83dbQydbXFdbdYdbjrdbwRdhDndi2odi87dj7xdjcadjitdjvLdkOqdkU9dl0edl3Kdl6xdlqkdlw3dmBEdodGdojZdwjkdx5Fe/2ee/yLe5lwe9U7eAsoeAy7eBYteIMGeIjgeKXPeMr9eT/+eV7MeVOkeVsZeX+IeX31eXepeXk8eXrPeXxiemHGemTYen8WesfJf0FIf3T4f3gef3mxf3zXf6qof7QafBYAfRhCfct+fgK8fhDnfiWIfomAfuYlg0Gyg1fLg2KOg4Tkg7VYg9GngJ24gKDegMVUgNlNgWKMgWw2gcx4gdhzggUcgiwIgpz/gz0Ngza/h0AUh3TZh7BthBVvhFylhNBMhNeLhPnehPtxhREXhSlShUZ4hUgLhUsxhVF9hXvShh3shhJghhrGhhxZhjKrhpmbhqPbhs3dhwbvhwdIhxJNhy2ohy87hyQ2hyXJhydchyjvhyqChywVi42Pi4Hsi4ppi4v8i8OaiBg2iHjEiHpXiI/oiTn5iVddidpwieD4iecIif9hil/uilrkimMUimSnimVcire2iws6j/Zxj/mXj1s6j3fbj6x9jCiRjD9gjE8ejEDzjFCxjFJEjFPXjFVqjMhGjMtsjNhvjSCgjSIzjTBejTHxjTOEjTUXjTaqjTg9jVtrjZu6jdIgjdvbjeMqjld+jnOljoRHjuFPkAN2kAUJkC0fkKXCkO5dkP5ikPBlkPoKkQmgkYUwkcmvkczVkhwgkiLbkoG6kxbQl+dTl/Xyl0YGl4IUl8BllBSclNHklVlplW35lX23lX9KlXXYlXdrlXwklY74lY8ilYDdm1osm35vm3m2m3tJm3zcm7+Wm7Ecm7gCm7somCyzmEoVmNuhmQz7meOgmeUzmfIMmhQgmimymoSQn+5sn/YTn/emn/k5n6WlnB4qnBS4nBZLnJNYnJTrnKBqnYNTnYsynYzFnZ2HndoSndulng0/nh28nh9PnhdwnhkDnlg3nnbLnnjgnnpznoJSnoPlnsRNo0+jo6DkoFSgoGp5oGwMoOuuoRR4oWxKoYr3of58og/Nog46ogAPogTIogZbogfuogmBojcBokrbolLWom/2om5yomOHonSvopIEoquhorsoowFQowLjowR2owYJowkvowrCoxS6oxdaoxjtozwlp4/Vp45Cp6fZp8dppFOopQsmpWSJpb5kpbgYpeTLph+DplHzplOGplUZpoAPps1zpwxfq4ccq6VRq6dXq7/Eq74xq7sLq7yeq8FXqC8vqHmQqP+kqR67qRONqWH6qbySqhlkqk6jqnYhqsHwqw1QqwERqwXKr/DYr210r28Hr2i7r2pOr2vhr4tjr5GvrA09rE6wrFjNrG5WrGswrGzDrH+nrH4UrHSirHY1rLpBrUxOrWn5rXxlraJLre2Ire8brfaXrfiNrn9GroiErt+Yrt4FrtxyruErruK+ruRRruXkrud3s3s5s3zMs4Lgs4eZs4lks4q/s6cms8EtsDmAsDsTsE+KsE33sExksF2hsF80sFEdsGPtsIWRsJ10sJ5YsP5gsPjwsPqDsQP1sRX9sS00sSVVsb9UsffusqJat253t2S2t2aYt2grt2m+t2tRt3/yt5cWt6est6mht6s0tBH0tCk6tDfYtDlrtGQEtGWXtJ1mtJ75tJpAtJvTtKCMtKIftLBKtLHdtMxgtR0/tRMZtRoZtRp+tRustSyItTX6tU9TtWI3tY5ytZGYtZMrtZQqtlZstlf/topJtrTLtsOLtthlttt9u21pu2iwu2pDu2vWu3O1uCbDuDs6uH7suHPCuHozuIISuc1Rucu+udB3udHtueqTugfAuhLFulS4urqTv8a7vAgrvCjuvCqBvFczvFn8vHZBvHrnvJzBvK2EvNGJvR1/vRVKvTeDvVbZvacZvf0/vlgSvlmlvs91vuTKw1eZw5rNw8sDw9rNwDPWwGT5wKBHwVTowa67wmPXwo1RwqgMwqzFwyIHx3Ygx3rpx50Xx7S7xJ3hxJxOxKEixQGAxR+YxRlMxRrfxSErxSK+xSRRxSkKxSqdxTWcxZ7Vxa5fxm9ExnDXxnP9xnYBxqs8xwIzy22ay62XyA/7yAKjyMQ7yW6ryXZoybknyfb6ylmXylsqyuigyw//yw5sywggywmzyxGSyxMlyxfeyxlxyzIMyztOz+Crz0TDz6U+z7a4z9JczPyMzbvxzfvkzjzpzkYYzn1lznvSztlfzu1A'; /* 12-27: 비교표 데이터(cmp/<키>.json)가 있는 상품에서만 모듈을 부름. 없는 상품에서 404 요청이 생기지 않도록 키 해시(FNV-1a 24비트) 목록으로 먼저 거름. cmp/ 파일을 추가·삭제하면 이 목록도 다시 만들어야 함 */var HAS = null; function has(k) { if (!HAS) { HAS = {}; for (var i = 0; i < CK.length; i += 4) HAS[CK.substr(i, 4)] = 1; } var h = 0x811c9dc5, u = unescape(encodeURIComponent(k)); for (var j = 0; j < u.length; j++) { h ^= u.charCodeAt(j); h = Math.imul(h, 0x01000193) >>> 0; } h &= 0xffffff; return HAS[btoa(String.fromCharCode(h >> 16 & 255, h >> 8 & 255, h & 255))] === 1; } function go() { var pm = location.pathname.match(/^\/products\/[^\/]+\/[^\/]+\/([^\/?#]+)\/?$/); if (done || !pm) return; var pk = pm[1]; try { pk = decodeURIComponent(pk); } catch (e) {} if (!has(pk) && !has(pm[1])) return; done = true; var base = src.replace(/tessol-tools(\.min)?\.js.*$/, ""); /* 12-28 TMI-SubAxis 이름 변경분은 고정 판 대신 이 커밋에서 읽음 */ if (/^tmi-orion-dynamics-/.test(pk)) base = base.replace(/@[0-9a-f]{40}\//, '@d49cbb9b15c69c507cd00ce6939532bfc9ea2f58/'); window.__TESSOL_CMP_BASE = base; var s = document.createElement("script"); s.src = base + "tessol-compare.min.js"; s.async = true; (document.body || document.head).appendChild(s); } go(); document.addEventListener("DOMContentLoaded", go); document.addEventListener("hah:content-swapped", go); })();

/* MadgeTech 소프트웨어·드라이버 안내(2026-12-07): 원본 tessol-mtsw.js */
/* MadgeTech 소프트웨어·USB 드라이버 안내 (2026-12-07)
   - /brands/madgetech : 히어로 아래 소프트웨어·드라이버·매뉴얼 3칸
   - 안내 페이지(페이지 빌더) : 본문 [[TESSOL-TOOL:mtsw]] 자리에 다운로드 첫 화면 + 3단계
   - MadgeTech 상품 상세 : 상단 정보의 '제품 자료' 위 한 줄, 제품자료 탭 위 한 줄
   링크·버전은 제조사 공식 사이트에서 2026-12-07 확인. 버전이 바뀌면 V 값만 고칩니다. */
(function () {
  if (window.__TESSOL_MTSW) return; window.__TESSOL_MTSW = 1;
  var MT = 'https://www.madgetech.com/wp-content/uploads/';
  var V = {
    ver: '4.3.1.3',
    sw: MT + '2026/09/MT4.3.1.3.zip',
    notes: MT + '2026/09/MadgeTech_ReleaseNotes_4.3.1.3.txt',
    drvVer: '6.7.2.0',
    drv: MT + '2022/04/IFC_Drivers_6.7.2.0.zip',
    manual: MT + '2025/07/MadgeTech-4-Software-Manual.pdf',
    blocked: 'https://www.madgetech.com/posts/support-articles/administrator-has-blocked-you-usb-installation-error/',
    page: '/support/madgetech-software'
  };
  var IMG = {
    main: '/uploads/editor/2026/12/1796649990_c6690d43015f869404fc.jpg',
    list: '/uploads/editor/2026/12/1796649995_ca3dd324f33a7d0d0edf.jpg',
    setup: '/uploads/editor/2026/12/1796650000_d1bc128620808a4338e9.jpg',
    start: '/uploads/editor/2026/12/1796650004_ec3575b0ba9636d98aa5.jpg',
    manual: '/uploads/editor/2026/12/1796650009_00572e7d73a0988f725d.jpg',
    cable: '/uploads/shop/451/IFC200web2.jpg',
    dock: '/uploads/editor/2026/10/1792814482_aaeb26bcde2fd45e9f97.jpg'
  };
  var N = '#002b5c';
  var CSS = '.tmsw,.tmsw *{box-sizing:border-box}.tmsw img{filter:none!important;opacity:1!important}'
    + '.tmsw a.tmsw-b{display:inline-block;background:' + N + ';color:#fff!important;font-weight:700;font-size:16px;line-height:1.4;padding:12px 22px;text-decoration:none!important;border:2px solid ' + N + '}'
    + '.tmsw a.tmsw-b.o{background:#fff;color:' + N + '!important}.tmsw a.tmsw-b small{font-weight:400;font-size:14px;margin-left:8px;opacity:.85}'
    + '.tmsw a.tmsw-b:hover{opacity:.88}.tmsw .m{color:#5e5e5e;font-size:14px}'
    + '.tmsw a.l{color:#154670;font-weight:700;text-decoration:none;border-bottom:1px solid #154670}'
    /* 브랜드 3칸 */
    + '.tmsw-br{padding:36px 0 8px}.tmsw-br h2{font-size:22px;font-weight:700;color:#0e1a24;margin:0 0 16px}'
    + '.tmsw-tl{display:flex;border-top:1px solid #c9d1d8;border-bottom:1px solid #c9d1d8}'
    + '.tmsw-t{flex:1;padding:24px 28px 26px;border-left:1px solid #e3e8ec;min-width:0}.tmsw-t:first-child{border-left:0;padding-left:0}.tmsw-t:last-child{padding-right:0}'
    + '.tmsw-t .im{height:170px;background:#f4f6f8;display:flex;align-items:center;justify-content:center;overflow:hidden;margin-bottom:16px}.tmsw-t .im.w{background:#fff}'
    + '.tmsw-t .im img{max-width:100%;max-height:100%;display:block}.tmsw-t b{display:block;font-size:20px;color:#0e1a24}.tmsw-t .m{margin:2px 0 14px}'
    + '.tmsw-br p.m{margin:14px 0 0}'
    /* 안내 페이지 */
    + '.tmsw-top{display:flex;gap:48px;align-items:center;padding:8px 0 44px;border-bottom:1px solid #c9d1d8;margin-bottom:48px}'
    + '.tmsw-top .t{flex:0 0 430px}.tmsw-top h1{font-size:36px;line-height:1.3;font-weight:700;color:#0e1a24;margin:6px 0 14px}'
    + '.tmsw-top p{color:#2c3844;margin:0}.tmsw-top .bs{display:flex;flex-direction:column;gap:10px;margin:26px 0 12px;align-items:flex-start}'
    + '.tmsw-top .sh{flex:1;border:1px solid #c9d1d8;min-width:0}.tmsw-top .sh img{width:100%;display:block}'
    + '.tmsw-h{display:inline-block;font-size:16px;font-weight:700;color:' + N + ';background:#f3e8e9;padding:5px 12px 6px;margin:0 0 18px}'
    + '.tmsw-st{display:flex;gap:28px}.tmsw-st>div{flex:1;min-width:0}'
    + '.tmsw-st .im{height:230px;border:1px solid #e3e8ec;background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden}'
    + '.tmsw-st .im img{max-width:100%;max-height:100%;display:block}'
    + '.tmsw-st .n{font-size:40px;font-weight:700;color:' + N + ';line-height:1;margin:18px 0 6px}.tmsw-st b{font-size:19px;color:#0e1a24}.tmsw-st p{color:#2c3844;margin:4px 0 0;font-size:16px}'
    + '.tmsw-w{border-left:4px solid ' + N + ';padding:14px 20px;background:#f8f1f2;font-weight:700;color:#0e1a24;margin:36px 0 8px}'
    /* 상품 상세 */
    + '.tmsw-row dd a{color:#154670;font-weight:700}'
    + '.tmsw-ln{display:flex;align-items:center;gap:18px;border-top:1px solid #c9d1d8;border-bottom:1px solid #c9d1d8;padding:12px 0;margin:0 0 20px}'
    + '.tmsw-ln img{height:56px;border:1px solid #e3e8ec;background:#fff}.tmsw-ln .x{min-width:0}.tmsw-ln b{display:block;color:#0e1a24}.tmsw-ln .tmsw-b{margin-left:auto;white-space:nowrap}'
    + '@media(max-width:900px){.tmsw-tl,.tmsw-st,.tmsw-top{flex-direction:column}.tmsw-t,.tmsw-t:first-child{border-left:0;padding:20px 0;border-top:1px solid #e3e8ec}.tmsw-t:first-child{border-top:0}'
    + '.tmsw-top .t{flex:none}.tmsw-top h1{font-size:28px}.tmsw-st{gap:24px}.tmsw-ln{flex-wrap:wrap}.tmsw-ln img{height:44px}.tmsw-ln .tmsw-b{margin-left:0}}';

  function css() { if (document.getElementById('tmsw-css')) return; var s = document.createElement('style'); s.id = 'tmsw-css'; s.textContent = CSS; document.head.appendChild(s); }
  function el(h) { var d = document.createElement('div'); d.innerHTML = h; return d.firstChild; }
  function ext(u, t, c) { return '<a class="' + (c || 'tmsw-b') + '" href="' + u + '" target="_blank" rel="noopener">' + t + '</a>'; }

  function brand() {
    if (!/^\/brands\/madgetech\/?$/.test(location.pathname) || document.querySelector('.tmsw-br')) return;
    var hero = document.querySelector('section.brands-hero'); if (!hero) return;
    css();
    var box = el('<section class="tmsw tmsw-br"><div class="container">'
      + '<h2>소프트웨어 · 드라이버</h2><div class="tmsw-tl">'
      + '<div class="tmsw-t"><div class="im"><img src="' + IMG.list + '" alt="로거 두 대가 연결된 MadgeTech 4 소프트웨어 장치 목록 화면" loading="lazy"></div><b>MadgeTech 4</b><div class="m">Windows용 · 무상 · ' + V.ver + '</div>' + ext(V.sw, '다운로드') + '</div>'
      + '<div class="tmsw-t"><div class="im w"><img src="' + IMG.cable + '" alt="MadgeTech IFC200 USB 인터페이스 케이블" loading="lazy"></div><b>USB 드라이버</b><div class="m">IFC 인터페이스용 · ' + V.drvVer + '</div>' + ext(V.drv, '다운로드') + '</div>'
      + '<div class="tmsw-t"><div class="im"><img src="' + IMG.manual + '" alt="MadgeTech 4 데이터로거 소프트웨어 매뉴얼 표지" loading="lazy"></div><b>소프트웨어 매뉴얼</b><div class="m">영문 PDF</div>' + ext(V.manual, 'PDF 열기', 'tmsw-b o') + '</div>'
      + '</div><p class="m">로거가 PC에서 보이지 않으면 <a class="l" href="' + V.page + '">설치·연결 안내</a></p></div></section>');
    hero.parentNode.insertBefore(box, hero.nextSibling);
  }

  function page() {
    var ps = document.querySelectorAll('p,div.ce-paragraph'), ph = null;
    for (var i = 0; i < ps.length; i++) if (ps[i].textContent.trim() === '[[TESSOL-TOOL:mtsw]]') { ph = ps[i]; break; }
    if (!ph) return;
    css();
    var b = el('<div class="tmsw tmsw-pg"><div class="tmsw-top"><div class="t"><div class="m">MadgeTech 고객지원</div>'
      + '<h1>MadgeTech 4<br>소프트웨어 · USB 드라이버</h1><p>모든 MadgeTech 로거에 무상 제공되는 Windows용 프로그램입니다.</p>'
      + '<div class="bs">' + ext(V.sw, 'MadgeTech 4 다운로드<small>' + V.ver + '</small>') + ext(V.drv, 'USB 드라이버 다운로드<small>' + V.drvVer + '</small>', 'tmsw-b o') + '</div>'
      + '<div class="m">Windows 7 이상 · .NET Framework 4.8 · 제조사 공식 파일</div></div>'
      + '<div class="sh"><img src="' + IMG.main + '" alt="로거 두 대가 연결된 MadgeTech 4 소프트웨어 메인 화면"></div></div>'
      + '<span class="tmsw-h">3단계로 시작</span><div class="tmsw-st">'
      + '<div><div class="im"><img src="' + IMG.setup + '" alt="MadgeTech 4 설치 마법사 첫 화면" loading="lazy"></div><div class="n">1</div><b>설치</b><p>설치 파일을 실행해 마법사를 따라갑니다.</p></div>'
      + '<div><div class="im"><img src="' + IMG.dock + '" alt="IFC400 도킹 스테이션에 끼운 MadgeTech HiTemp140 로거" loading="lazy"></div><div class="n">2</div><b>연결</b><p>로거를 인터페이스에 끼우고 PC USB에 꽂습니다.</p></div>'
      + '<div><div class="im"><img src="' + IMG.start + '" alt="MadgeTech 4 로거 시작 설정 창" loading="lazy"></div><div class="n">3</div><b>시작 · 다운로드</b><p>장치 목록에서 로거를 골라 기록을 시작하거나 데이터를 받습니다.</p></div>'
      + '</div><div class="tmsw-w">설치가 끝나기 전에는 USB 인터페이스를 꽂지 않습니다.</div></div>');
    ph.parentNode.replaceChild(b, ph);
    /* 사이트 히어로 없이 쓰는 페이지라 제목은 위 H1 하나만 둡니다 */
  }

  function product() {
    if (!/^\/products\/[^\/]+\/[^\/]+\/[^\/]+\/?$/.test(location.pathname)) return;
    var a = document.querySelector('.pview-meta a[href$="/brands/madgetech"]'); if (!a) return;
    css();
    var docs = document.querySelector('.pview-meta__row--docs'), meta = a.closest('.pview-meta');
    if (meta && !meta.querySelector('.tmsw-row')) {
      var row = el('<div class="pview-meta__row tmsw tmsw-row"><dt>소프트웨어</dt><dd><a href="' + V.page + '">MadgeTech 4 · USB 드라이버 다운로드</a></dd></div>');
      if (docs && docs.parentNode === meta) meta.insertBefore(row, docs); else meta.appendChild(row);
    }
    var blk = document.querySelector('#pview-docs'), ttl = blk && blk.querySelector('.pview-block-title');
    if (blk && !blk.querySelector('.tmsw-ln')) {
      var ln = el('<div class="tmsw tmsw-ln"><img src="' + IMG.list + '" alt="MadgeTech 4 소프트웨어 장치 목록 화면" loading="lazy"><img src="' + IMG.cable + '" alt="MadgeTech IFC200 USB 인터페이스 케이블" loading="lazy">'
        + '<div class="x"><b>이 로거용 소프트웨어 · USB 드라이버</b><span class="m">MadgeTech 4 (' + V.ver + ') · 무상</span></div>'
        + '<a class="tmsw-b" href="' + V.page + '">다운로드 · 설치 안내</a></div>');
      if (ttl) ttl.parentNode.insertBefore(ln, ttl.nextSibling); else blk.insertBefore(ln, blk.firstChild);
    }
  }

  function run() { try { brand(); } catch (e) {} try { page(); } catch (e) {} try { product(); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  window.addEventListener('load', run); setTimeout(run, 1500);
  document.addEventListener('hah:content-swapped', function () { setTimeout(run, 80); });
})();

/* 제품 자료 PDF 새 탭 바로 열기(2026-12-07): 상품 상세 a.pview-docs__item 클릭 시 /shopact(500)·자료실 글·/postact 링크를 PDF로 연다. 번호표 pdfdocs/pdf_map.json(클릭 때만 로드). 못 찾으면 원래 링크. */
;(function(){if(window.__PDFD)return;window.__PDFD=1;var c=document.currentScript,src=(c&&c.src||"").replace(/@[0-9a-f]{7,40}\//,'@'+(window.__TT_DATA||'2ae83241c718b2c4911e998c1745945e5f27b561')+'/'),ONLY=null,mapP=null;
function mapUrls(){var b=src.replace(/tessol-tools(\.min)?\.js.*$/,"")+"pdfdocs/pdf_map.json";return [b,b.replace(/\/\/[a-z]*\.?jsdelivr\.net\//,"//cdn.jsdelivr.net/"),b.replace(/\/\/[a-z]*\.?jsdelivr\.net\//,"//fastly.jsdelivr.net/")];}
function getMap(){if(!mapP){var U=mapUrls(),i=0;mapP=new Promise(function(res){(function t(){if(i>=U.length||!src)return res({});fetch(U[i++]).then(function(r){if(!r.ok)throw 0;return r.json()}).then(res).catch(t)})()})}return mapP}
function code(){var q=document.querySelector('a[href*="/support/quote/"]');return q&&(q.getAttribute("href").match(/quote\/([^?#\/]+)/)||[])[1]}
async function fromPost(pid){var h=await(await fetch("/support/resources/view/"+pid,{credentials:"same-origin"})).text(),k=h.indexOf('id="resource-'+pid+'"');if(k<0)return null;var m=h.slice(k,k+3000).match(/postact\/download\/(\d+)/);if(!m)return null;var r=await fetch("/postact/download/"+m[1],{credentials:"same-origin"});if(!r.ok)return null;var b=await r.arrayBuffer();if(new Uint8Array(b.slice(0,4)).join()!=="37,80,68,70")return null;return URL.createObjectURL(new Blob([b],{type:"application/pdf"}))}
async function resolve(href){var m=href.match(/\/support\/resources\/view\/(\d+)/);if(m)return fromPost(m[1]);m=href.match(/\/postact\/download\/(\d+)/);if(m){var mp=await getMap(),p=mp.p&&mp.p[m[1]];return p?fromPost(p):null}m=href.match(/\/shopact\/download\/(\d+)/);if(!m)return null;var map=await getMap(),v=map.s&&map.s[m[1]];if(typeof v==="string")return v;if(typeof v==="number")return fromPost(v);var r=await fetch(href,{method:"HEAD"}),cd=r.headers.get("content-disposition")||"",f=(cd.match(/filename\*=UTF-8''([^;,\s]+)/)||[])[1],cc=code();if(f&&cc){var s=await fetch("/data/item/"+cc+"/"+f,{method:"HEAD"});if(s.ok)return "/data/item/"+cc+"/"+f}return null}
var busy=false;document.addEventListener("click",function(e){if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;if(ONLY&&ONLY.indexOf(location.pathname.replace(/\/$/,""))<0)return;var a=e.target.closest&&e.target.closest("a.pview-docs__item");if(!a)return;var h=a.getAttribute("href")||"";if(/^(https?:\/\/[^\/]*tessol\.com)?\/(data|uploads)\/[^?#]*\.pdf$/i.test(h)){a.target="_blank";a.rel="noopener";return}if(!/(shop|post)act\/download\/\d+|resources\/view\/\d+/.test(h))return;e.preventDefault();if(busy)return;busy=true;var w=window.open("","_blank");if(w){try{w.document.title=(a.textContent||"제품 자료").trim();w.document.body.style.cssText="font:15px sans-serif;color:#555;padding:40px";w.document.body.textContent="PDF를 여는 중입니다…"}catch(_){}}function go(u){busy=false;if(w){if(!w.closed)w.location.href=u}else location.href=u}function back(){busy=false;if(w){if(!w.closed)w.location.href=a.href}else location.href=a.href}resolve(a.href).then(function(u){u?go(u):back()}).catch(back)},true)})();

/* 12-08 솔루션 메뉴 한 번만: 옛 판 스크립트(__TESSOL_PFNAV 선점)가 같이 실행돼도 중복을 지움 */
;(function(){if(window.__TT_SOLDEDUPE)return;window.__TT_SOLDEDUPE=1;var L='솔루션';function dedupe(){document.querySelectorAll('nav.menu').forEach(function(nav){var xs=[].filter.call(nav.querySelectorAll('.menu__item>.menu__link'),function(a){return a.textContent.trim()===L}).map(function(a){return a.parentNode});if(xs.length<2)return;var keep=xs.filter(function(x){return !x.classList.contains('tt-pf1')})[0]||xs[0];xs.forEach(function(x){if(x!==keep&&x.parentNode)x.parentNode.removeChild(x)})})}
function start(){dedupe();try{document.querySelectorAll('nav.menu').forEach(function(n){var mo=new MutationObserver(dedupe);mo.observe(n,{childList:true,subtree:true});setTimeout(function(){mo.disconnect()},15000)})}catch(e){}setTimeout(dedupe,1500);setTimeout(dedupe,4000)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();document.addEventListener('hah:content-swapped',dedupe)})();

/* 12-19 상세 고정 탭 떨림 수정: 테마 CSS가 스크롤 중(is-scroll-down/up) padding-top만 0으로 하고 margin-top:-20px는 남겨 본문이 20px 튐 → 탭이 헤더에 닿는 지점에서 크롬 스크롤 고정이 위치를 되돌려 클래스가 매 프레임 바뀌며 떨림. margin-top도 0으로 맞춤 */
;(function(){if(window.__TT_TABJIT)return;window.__TT_TABJIT=1;var s=document.createElement('style');s.id='tt-tabjit';s.textContent='body.is-scroll-down .page-product-view .pview-tabs-sticky,body.is-scroll-up .page-product-view .pview-tabs-sticky{margin-top:0!important}';(document.head||document.documentElement).appendChild(s)})();


/* 12-20 MadgeTech 브랜드 페이지 안내·FAQ·구조화 데이터(검색 "메지텍"·"madgetech" 순위용). /brands/madgetech 상품 목록 아래에 용도별 대표 모델 표, 자주 묻는 질문, Brand·BreadcrumbList·FAQPage를 더함. 사실은 각 상품 상세 공개 설명 기준 */
;(function(){if(window.__TT_MTBR)return;window.__TT_MTBR=1;
var P='/products/logger/',R=[
['멸균기·오토클레이브·고온 공정','HiTemp140',P+'temperature-logger/madgetech-hitemp140','−200 ~ +260 °C 프로브, IP68 본체'],
['레토르트·고온 압력','PR140',P+'pressure-dp-logger/madgetech-pr140','0 ~ 5 bar, −20 ~ +140 °C, IP68'],
['초저온 냉동고·드라이아이스 운송','CryoTemp',P+'temperature-logger/madgetech-cryotemp','−86 ~ +35 °C, ±1.0 °C'],
['초저온 냉동고 밸리데이션','ULT90',P+'temperature-logger/madgetech-ult90','CryoTemp 9개·15개, IQ/OQ/PQ 프로토콜'],
['EtO 멸균·용제 보관(위험 장소)','Temp1000IS',P+'temperature-logger/madgetech-temp1000is','본질안전, 316 스테인리스, −40 ~ +80 °C'],
['창고·실험실 온습도','RHTemp101A',P+'temperature-humidity-logger/madgetech-rhtemp101a','24 g 소형, 15분 간격 기준 10년 배터리'],
['창고·약국 실시간 감시','RFRHTemp2000A',P+'temperature-humidity-logger/madgetech-element-ht','2.45 GHz 무선, LCD·경보'],
['현장 다채널 측정','Titan S8',P+'multichannel-logger/madgetech-titan-s8','8채널, 5 in 터치스크린'],
['배터리·태양광 직류 전압','Volt101A',P+'current-voltage-logger/madgetech-volt101a','160 mV ~ 30 V 네 가지 범위']];
var F=[
['MadgeTech와 메지텍은 같은 회사입니까?','네. MadgeTech, Inc.는 국내에서 메지텍, 메지테크, 매지텍 등으로 표기되는 미국 데이터로거 제조사입니다. 1996년 미국 뉴햄프셔주에서 설립되어 설계·생산·서비스를 미국에서 수행합니다.'],
['MadgeTech 제품은 한국에서 어디를 통해 공급됩니까?','MadgeTech 본사 홈페이지의 대리점 안내에 (주)테솔이 한국 독점 공급사(exclusive distributor for South Korea)로 등재되어 있습니다. 모델 선정, 견적, 기술 지원은 (주)테솔(031-713-5988, sales@tessol.com)로 문의하시면 됩니다.'],
['MadgeTech 소프트웨어는 따로 구입해야 합니까?','아닙니다. MadgeTech 4 소프트웨어는 모든 MadgeTech 로거에 무상으로 제공되는 Windows용 프로그램이며, 로거 설정·시작·데이터 다운로드·그래프와 보고서 작성을 지원합니다.'],
['멸균기 온도 기록에는 어떤 모델이 적합합니까?','오토클레이브와 고온 공정에는 −200 ~ +260 °C 프로브와 IP68 본체를 갖춘 HiTemp140을, 압력까지 함께 기록해야 하면 0 ~ 5 bar를 −20 ~ +140 °C에서 기록하는 PR140을 주로 검토합니다. EtO 멸균처럼 위험 장소에서는 본질안전 모델인 Temp1000IS를 확인하십시오.'],
['구입 후 교정을 받을 수 있습니까?','(주)테솔은 KOLAS 공인교정기관(ISO/IEC 17025)으로 MadgeTech 로거의 교정과 밸리데이션 업무를 국내에서 지원합니다.']];
var CSS='.ttmb{padding:48px 0 24px}.ttmb,.ttmb *{box-sizing:border-box}.ttmb h2{font-size:24px;font-weight:700;color:#0e1a24;margin:0 0 14px}.ttmb h3{font-size:19px;font-weight:700;color:#0e1a24;margin:36px 0 12px}'
+'.ttmb p{color:#2c3844;font-size:16px;line-height:1.75;margin:0 0 10px;max-width:920px}.ttmb a.l{color:#154670;font-weight:700;text-decoration:none;border-bottom:1px solid #154670}'
+'.ttmb table{width:100%;border-collapse:collapse;border-top:2px solid #0e1a24;font-size:15px}.ttmb th,.ttmb td{text-align:left;padding:12px 14px;border-bottom:1px solid #e3e8ec;vertical-align:top}.ttmb th{background:#f4f6f8;color:#0e1a24;font-weight:700}'
+'.ttmb td a{color:#154670;font-weight:700;text-decoration:none}.ttmb td a:hover{text-decoration:underline}'
+'.ttmb dl{margin:0;border-top:2px solid #0e1a24}.ttmb dt{font-weight:700;color:#0e1a24;padding:16px 0 6px;font-size:16px}.ttmb dd{margin:0;padding:0 0 16px;border-bottom:1px solid #e3e8ec;color:#2c3844;line-height:1.7}'
+'@media(max-width:760px){.ttmb h2{font-size:21px}.ttmb table,.ttmb tbody,.ttmb tr,.ttmb td{display:block;width:100%}.ttmb thead{display:none}.ttmb tr{border-bottom:1px solid #e3e8ec;padding:10px 0}.ttmb td{border:0;padding:2px 0}.ttmb td:first-child{color:#5e5e5e;font-size:14px}}';
function e(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function ld(){if(document.getElementById('tt-mtbr-ld'))return;var O=location.origin,u=O+'/brands/madgetech';var s=document.createElement('script');s.type='application/ld+json';s.id='tt-mtbr-ld';
s.textContent=JSON.stringify({'@context':'https://schema.org','@graph':[
{'@type':'CollectionPage','@id':u+'#page','url':u,'name':'MadgeTech(메지텍) 데이터로거','inLanguage':'ko-KR','about':{'@id':u+'#brand'},'isPartOf':{'@id':O+'/#website'},'publisher':{'@id':O+'/#organization'}},
{'@type':'Brand','@id':u+'#brand','name':'MadgeTech','alternateName':['메지텍','메지테크','매지텍','MadgeTech, Inc.'],'url':'https://www.madgetech.com/','sameAs':['https://www.madgetech.com/','https://www.madgetech.com/distributors/tessol/']},
{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':'홈','item':O+'/'},{'@type':'ListItem','position':2,'name':'브랜드','item':O+'/brands'},{'@type':'ListItem','position':3,'name':'MadgeTech','item':u}]},
{'@type':'FAQPage','@id':u+'#faq','url':u,'inLanguage':'ko-KR','mainEntity':F.map(function(f){return{'@type':'Question','name':f[0],'acceptedAnswer':{'@type':'Answer','text':f[1]}}})}]});
document.head.appendChild(s)}
function run(){if(!/^\/brands\/madgetech\/?$/.test(location.pathname))return;ld();if(document.querySelector('.ttmb'))return;var c=document.getElementById('contents');if(!c)return;
if(!document.getElementById('ttmb-css')){var st=document.createElement('style');st.id='ttmb-css';st.textContent=CSS;document.head.appendChild(st)}
var h='<section class="ttmb" aria-labelledby="ttmb-h"><div class="container"><h2 id="ttmb-h">MadgeTech(메지텍) 용도별 대표 모델</h2><table><thead><tr><th>용도</th><th>모델</th><th>핵심 사양</th></tr></thead><tbody>'
+R.map(function(r){return'<tr><td>'+e(r[0])+'</td><td><a href="'+r[2]+'">MadgeTech '+e(r[1])+'</a></td><td>'+e(r[3])+'</td></tr>'}).join('')
+'</tbody></table><p style="margin-top:14px">용도에 따라 모델을 고르는 자세한 기준은 <a class="l" href="/insight/cases/view/5715">MadgeTech(메지텍) 데이터로거 용도별 모델 선택</a>, 소프트웨어 설치는 <a class="l" href="/support/madgetech-software">MadgeTech 4 소프트웨어·USB 드라이버 안내</a>에서 확인하실 수 있습니다.</p>'
+'<h3>자주 묻는 질문</h3><dl>'+F.map(function(f){return'<dt>'+e(f[0])+'</dt><dd>'+e(f[1])+'</dd>'}).join('')+'</dl></div></section>';
var d=document.createElement('div');d.innerHTML=h;c.appendChild(d.firstChild)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();document.addEventListener('hah:content-swapped',function(){var x=document.getElementById('tt-mtbr-ld');if(x&&!/^\/brands\/madgetech\/?$/.test(location.pathname))x.remove();run()})})();

/* 인사이트 옛 형식 글 제품 사진 카드화(2026-12-20, 시험 3편 5637·277·5681): 본문 제품 사진에 바로 아래 문장의 제품 링크를 걸고 '제품 상세 보기' 줄을 붙입니다. CMS 본문은 바꾸지 않습니다. */
(function(){var IDS=/^\/insight\/[^\/]+\/view\/(5637|277|5681)\/?$/;
function run(){if(!IDS.test(location.pathname))return;var b=document.querySelector('.news-post__body');if(!b)return;
[].forEach.call(b.querySelectorAll('.image-tool img[src*="/uploads/shop/"]'),function(im){var w=im.closest('.image-tool');if(!w||w.getAttribute('data-ttpc'))return;var p=w.nextElementSibling;if(!p||p.tagName!=='P')return;var a=p.querySelector('a[href^="/products/"]');if(!a)return;w.setAttribute('data-ttpc','1');var h=a.getAttribute('href'),n=(a.textContent||'').replace(/\s+/g,' ').trim();
var l=document.createElement('a');l.href=h;l.setAttribute('data-tt-pos','photo');l.style.display='block';im.parentNode.insertBefore(l,im);l.appendChild(im);
var c=document.createElement('a');c.href=h;c.className='tessol-mixed__cta';c.setAttribute('data-tt-pos','photo-cta');c.textContent=n+' 제품 상세 보기';var q=document.createElement('p');q.className='ttpc';q.appendChild(c);p.parentNode.insertBefore(q,p.nextSibling)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();document.addEventListener('hah:content-swapped',run)})();
/* 글 화면 디자인 정리 2차(2026-12-20): 인사이트·뉴스 글의 제품 카드, 견적 안내, 함께 볼 글, 관련 제품을 본문 폭(840px)과 같은 선·여백·글자 체계로 맞춤.
   모서리·그림자·그라데이션 없음, 선은 굵은 선(2px #0e1a24)과 가는 선(1px #d6dce1) 두 가지만. 끄려면 하단스크립트에서 window.__TESSOL_D2OFF=1 */
;(function () {
  if (window.__TESSOL_D2 || window.__TESSOL_D2OFF) return; window.__TESSOL_D2 = 1;
  var R = 'html.tt-d2 body .page-news-post #post-content#post-content ', K = '#0e1a24', L = '#d6dce1', N = '#154670', S = '#4a5560', T = '#f4f6f8';
  var M = R + '.tessol-mixed', C = R + '.tessol-callout', Y = R + 'ul.t-lc', G = 'html.tt-d2 body .page-news-post .news-post__related.news-post__related ', B = '#e3e7eb';
  var css = ''
    /* 제품 카드 */
    + M + '{display:grid!important;grid-template-columns:232px minmax(0,1fr)!important;gap:40px!important;align-items:center!important;width:100%!important;max-width:840px!important;margin:56px auto!important;padding:32px 0!important;border:0!important;border-top:2px solid ' + K + '!important;border-bottom:1px solid ' + L + '!important;border-radius:0!important;background:none!important;box-shadow:none!important;box-sizing:border-box!important}'
    + M + '__media{order:0!important;width:232px!important;height:232px!important;max-width:none!important;margin:0!important;padding:0!important;aspect-ratio:auto!important;border:1px solid ' + B + '!important;box-sizing:border-box!important;border-radius:0!important;background:#fff!important;overflow:hidden!important}'
    + M + '__media img{display:block!important;width:100%!important;height:100%!important;max-width:none!important;margin:0!important;padding:22px!important;box-sizing:border-box!important;object-fit:contain!important;aspect-ratio:auto!important;border:0!important;border-radius:0!important}'
    + M + '__copy{order:1!important;min-width:0!important;padding:0!important;margin:0!important}'
    + M + '__copy::before{content:"이 글에 나온 장비";display:block;margin:0 0 10px;font-size:13px;font-weight:600;line-height:1.4;letter-spacing:.04em;color:' + N + '}'
    + M + '__title{margin:0 0 10px!important;padding:0!important;border:0!important;font-size:22px!important;font-weight:700!important;line-height:1.4!important;letter-spacing:-.02em!important;color:' + K + '!important;word-break:keep-all}'
    + M + '__text{margin:0 0 22px!important;font-size:16px!important;line-height:1.75!important;color:' + S + '!important;word-break:keep-all}'
    + R + 'a.tessol-mixed__cta{display:inline-flex!important;align-items:center!important;gap:10px!important;width:auto!important;max-width:100%!important;height:auto!important;min-height:48px!important;margin:0!important;padding:12px 22px!important;box-sizing:border-box!important;border:0!important;border-radius:2px!important;background:' + N + '!important;color:#fff!important;font-size:15px!important;font-weight:600!important;line-height:1.45!important;letter-spacing:-.01em!important;text-decoration:none!important;box-shadow:none!important;word-break:keep-all;text-align:left!important}'
    + R + 'a.tessol-mixed__cta::after,' + R + 'a.tessol-callout__cta::after{content:""!important;display:block!important;position:static!important;background:none!important;flex:0 0 auto;width:7px;height:7px;border-top:1.5px solid currentColor;border-right:1.5px solid currentColor;transform:rotate(45deg)}'
    + R + 'a.tessol-mixed__cta:hover,' + R + 'a.tessol-callout__cta:hover{background:' + K + '!important}'
    /* 사진 없는 안내 블록(옛 형식 글 끝의 견적 안내)은 한 단으로 */
    + M + ':not(:has(.tessol-mixed__media)){grid-template-columns:minmax(0,1fr)!important}' + M + ':not(:has(.tessol-mixed__media)) .tessol-mixed__copy::before{content:none!important}'
    /* 옛 형식 글의 제품 사진(링크 카드) */
    + R + '.image-tool:has(a[data-tt-pos=photo]){max-width:840px!important;margin-left:auto!important;margin-right:auto!important;border:1px solid ' + B + '!important;box-sizing:border-box!important;background:#fff!important}'
    + R + '.image-tool:has(a[data-tt-pos=photo]) .image-tool__image{border:0!important;background:none!important;padding:0!important}'
    + R + 'a[data-tt-pos=photo] img{display:block!important;width:auto!important;max-width:100%!important;height:300px!important;margin:0 auto!important;padding:28px!important;box-sizing:border-box!important;object-fit:contain!important;border:0!important}'
    + R + 'p.ttpc{margin-top:20px!important}'
    /* 견적 안내 */
    + C + '{display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;gap:16px 40px!important;align-items:center!important;width:100%!important;max-width:840px!important;margin:64px auto!important;padding:32px 36px!important;box-sizing:border-box!important;border:0!important;border-left:3px solid ' + K + '!important;border-radius:0!important;background:' + T + '!important;box-shadow:none!important;color:' + K + '!important}'
    + C + '::before,' + C + '::after{content:none!important;display:none!important}'
    + C + '__text{margin:0!important;max-width:none!important;font-size:18px!important;font-weight:500!important;line-height:1.7!important;letter-spacing:-.01em!important;color:' + K + '!important;word-break:keep-all}'
    + R + 'a.tessol-callout__cta{display:inline-flex!important;align-items:center!important;gap:10px!important;min-height:48px!important;margin:0!important;padding:12px 24px!important;box-sizing:border-box!important;border:0!important;border-radius:2px!important;background:' + N + '!important;color:#fff!important;font-size:15px!important;font-weight:600!important;line-height:1.45!important;white-space:nowrap;text-decoration:none!important;box-shadow:none!important}'
    /* 함께 볼 글 */
    + Y + '{display:block!important;counter-reset:ttrl!important;list-style:none!important;width:100%!important;max-width:840px!important;grid-template-columns:none!important;margin:24px auto 0!important;padding:0!important;border-top:2px solid ' + K + '}'
    + Y + '>li{display:block!important;width:auto!important;max-width:none!important;counter-increment:ttrl!important;list-style:none!important;margin:0!important;padding:0!important;border:0!important;border-bottom:1px solid ' + L + '!important;border-radius:0!important;background:none!important}' + Y + '>li::before,' + Y + '>li::marker{content:none!important;display:none!important}'
    + Y + ' a.t-card{display:flex!important;flex-direction:row!important;align-items:center!important;width:auto!important;height:auto!important;min-height:0!important;text-align:left!important;gap:20px!important;margin:0!important;padding:20px 4px 20px 0!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important;color:' + K + '!important;text-decoration:none!important;transform:none!important}'
    + Y + ' a.t-card::before{content:counter(ttrl,decimal-leading-zero);flex:0 0 auto;font-size:14px;font-weight:600;font-variant-numeric:tabular-nums;letter-spacing:.02em;color:#6b7783}'
    + Y + ' a.t-card::after{content:"";flex:0 0 auto;width:8px;height:8px;border-top:1.5px solid ' + K + ';border-right:1.5px solid ' + K + ';transform:rotate(45deg)}'
    + Y + ' .t-th,' + Y + ' .t-k,' + Y + ' .t-ds:empty{display:none!important}'
    + Y + ' .t-bd{display:block!important;flex:1 1 auto!important;min-width:0;padding:0!important;text-align:left!important}'
    + Y + ' .t-tt{display:block!important;margin:0!important;font-size:18px!important;font-weight:600!important;line-height:1.5!important;letter-spacing:-.02em!important;color:' + K + '!important;word-break:keep-all}'
    + Y + ' .t-ds{display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin:4px 0 0!important;font-size:15px!important;line-height:1.6!important;color:' + S + '!important;word-break:keep-all}'
    + Y + ' a.t-card:hover .t-tt{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px}'
    /* 관련 제품 */
    + G.replace(/ $/, '') + '{border-top:2px solid ' + K + '!important;padding-top:40px!important}'
    + G + '.news-post__related-title{margin:0 0 28px!important;font-size:24px!important;font-weight:700!important;letter-spacing:-.02em!important;color:' + K + '!important}'
    + G + '.news-post__related-grid{gap:40px 24px!important}'
    + G + '.prd-card,' + G + '.prd-card__link{border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important;padding:0!important;transform:none!important}'
    + G + '.prd-card__link{display:block!important;text-decoration:none!important}'
    + G + '.prd-card__thumb-wrap{display:flex!important;align-items:center!important;justify-content:center!important;aspect-ratio:1/1!important;width:100%!important;height:auto!important;margin:0!important;padding:0!important;border:1px solid ' + B + '!important;box-sizing:border-box!important;border-radius:0!important;background:#fff!important;overflow:hidden!important}'
    + G + '.prd-card__thumb{width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;padding:12%!important;box-sizing:border-box!important;object-fit:contain!important;border-radius:0!important;transition:transform .25s ease}'
    + G + '.prd-card__link:hover .prd-card__thumb{transform:scale(1.04)}'
    + G + '.prd-card__body{padding:16px 0 0!important}'
    + G + '.prd-card__brand{order:-1;margin:0 0 6px!important;font-size:12px!important;font-weight:600!important;line-height:1.4!important;letter-spacing:.06em!important;text-transform:uppercase;color:#6b7783!important}'
    + G + '.prd-card__body,' + G + '.prd-card__meta{display:flex!important;flex-direction:column!important}'
    + G + '.prd-card__meta{order:-1;margin:0!important;gap:0!important}'
    + G + '.prd-card__model{display:none!important}'
    + G + '.prd-card__name{margin:0!important;font-size:16px!important;font-weight:600!important;line-height:1.5!important;letter-spacing:-.02em!important;color:' + K + '!important;word-break:keep-all;white-space:normal!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'
    + G + '.prd-card__link:hover .prd-card__name{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px}'
    + '@media (max-width:767px){'
    + M + '{grid-template-columns:minmax(0,1fr)!important;gap:22px!important;margin:44px auto!important;padding:24px 0 28px!important}'
    + M + '__media{width:100%!important;height:200px!important}' + M + '__media img{padding:18px!important}'
    + M + '__title{font-size:19px!important}' + M + '__text{font-size:15px!important;margin-bottom:18px!important}'
    + R + 'a.tessol-mixed__cta,' + R + 'a.tessol-callout__cta{display:flex!important;justify-content:space-between!important;width:100%!important}'
    + R + 'a[data-tt-pos=photo] img{height:220px!important;padding:20px!important}'
    + C + '{grid-template-columns:minmax(0,1fr)!important;margin:48px auto!important;padding:24px 20px!important}' + C + '__text{font-size:16px!important}'
    + Y + ' a.t-card{gap:14px!important;padding:17px 2px 17px 0!important;align-items:flex-start!important}' + Y + ' a.t-card::before{margin-top:3px}' + Y + ' a.t-card::after{margin-top:8px}' + Y + ' .t-ds{font-size:14px!important}' + Y + ' .t-tt{font-size:16px!important}'
    + G.replace(/ $/, '') + '{padding-top:32px!important}' + G + '.news-post__related-title{font-size:20px!important;margin-bottom:20px!important}' + G + '.news-post__related-grid{gap:28px 14px!important}' + G + '.prd-card__name{font-size:14px!important}' + G + '.prd-card__body{padding-top:12px!important}' + G + '.prd-card__brand{font-size:11px!important}'
    + '}';
  function go() {
    document.documentElement.classList.add('tt-d2');
    if (!document.getElementById('tt-d2-css')) { var s = document.createElement('style'); s.id = 'tt-d2-css'; s.textContent = css; (document.head || document.documentElement).appendChild(s); }
    /* 브랜드 줄의 '브랜드 : ' 머리말을 떼고 브랜드명만 남김 */
    Array.prototype.forEach.call(document.querySelectorAll('.news-post__related .prd-card__brand'), function (e) { if (/^\s*브랜드\s*:/.test(e.textContent)) e.textContent = e.textContent.replace(/^\s*브랜드\s*:\s*/, ''); });    pre();
  }
  /* 함께 볼 글 요약: 원래는 목록이 화면에 들어온 뒤에야 글을 불러와 2~3초 늦게 채워짐 → 화면 1,500px 앞에서 미리 불러 채움(사진은 쓰지 않음, 같은 세션에서는 저장해 둔 값 사용) */
  function pre() {
    Array.prototype.forEach.call(document.querySelectorAll('.page-news-post #post-content ul.t-lc'), pre1);
  }
  function pre1(ul) {
    if (ul.getAttribute('data-d2')) return; ul.setAttribute('data-d2', '1');
    function fill() {
      Array.prototype.forEach.call(ul.querySelectorAll('a.t-card'), function (a) {
        var ds = a.querySelector('.t-ds'), u = a.href.split('#')[0], key = 'ttrc1:' + u, c = null; if (!ds || ds.textContent.trim()) return;
        c = window.__tlcG(key);
        function put(c) { if (c && c.d && !ds.textContent.trim()) ds.textContent = c.d; }
        if (c) return put(c);
        window.__tlcH(function () { (window.__ttqrun || function (f) { f(function () {}); })(function (done) {
          fetch(u, { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (h) {
            var d = new DOMParser().parseFromString(h, 'text/html'), g = function (q) { var e = d.querySelector(q); return e ? (e.getAttribute('content') || '').trim() : ''; }, t = document.createElement('textarea');
            t.innerHTML = g('meta[property="og:description"]') || g('meta[name="description"]'); c = { i: g('meta[property="og:image"]'), d: t.value.replace(/\s+/g, ' ').trim() };
            window.__tlcS(key, c); put(c); done();
          }).catch(done);
        }); });
      });
    }
    if (!('IntersectionObserver' in window)) return fill();
    var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); fill(); } }, { rootMargin: '700px 0px' }); io.observe(ul);
  }
  go(); if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go);
  document.addEventListener('hah:content-swapped', function () { setTimeout(go, 60); });
})();
;(function(){if(window.__TT_HEROFIT)return;window.__TT_HEROFIT=1;
/* 히어로·소제목 제목 넘침 보정(2026-12-26): 가운뎃점 앞뒤를 줄바꿈 금지(U+2060)로 붙인 긴 모델명이 칸 밖으로 나가면 점 뒤에서 줄이 바뀌게 풀어 줌 */
var st=document.createElement("style");st.id="tt-herofit";st.textContent=":is(#sit_inf,.editorjs-content) :is(.tessol-hero__title,.ej-heading--e2,h2.ej-heading){overflow-wrap:break-word}";(document.head||document.documentElement).appendChild(st);
function fit(){var q=document.querySelectorAll(":is(#sit_inf,.editorjs-content) :is(.tessol-hero__title,.ej-heading--e2,h2.ej-heading)");for(var i=0;i<q.length;i++){var h=q[i];try{var P=h.parentElement,cs=getComputedStyle(P);if(h.getBoundingClientRect().right<=P.getBoundingClientRect().right-parseFloat(cs.paddingRight||0)+1&&h.scrollWidth<=h.clientWidth+1)continue;var w=document.createTreeWalker(h,4),t;while(t=w.nextNode())if(t.nodeValue.indexOf("\u2060")>=0)t.nodeValue=t.nodeValue.replace(/\u2060\u00b7\u2060/g,"\u00b7\u200b")}catch(e){}}}
[400,1200,2500].forEach(function(ms){setTimeout(fit,ms)});window.addEventListener("load",function(){setTimeout(fit,100)});window.addEventListener("resize",function(){clearTimeout(window.__ttHF);window.__ttHF=setTimeout(fit,250)});
})();

/* 브랜드 페이지 소개 영역: /brands/<key> 에서만 tessol-brand.min.js 를 불러옵니다 (2026-12-26) */
(function () { var c = document.currentScript, src = c && c.src, on = false; if (!src) return;
  /* 브랜드 페이지: 소개 영역이 준비될 때까지 바뀌는 자리(배너 글·목록)를 잠깐 가린다. 늦거나 실패하면 1.2초 뒤 원래 화면. 데이터는 모듈과 동시에 받는다. */
  var RE = /^\/brands\/([^\/?#]+)\/?$/, H = ['gcore', 'cdn', 'fastly'], de = document.documentElement;
  function show() { de.classList.remove('tbi-w'); }
  function veil() { if (window.__tbiShow) return; window.__tbiShow = show; var st = document.createElement('style'); st.id = 'tbi-pre'; st.textContent = '.tbi-w .brands-hero__content,.tbi-w nav.brands-breadcrumb~*{opacity:0!important}'; document.head.appendChild(st); de.classList.add('tbi-w'); setTimeout(show, 1200); }
  function data(k) { var i = 0; function g() { return fetch(src.replace(/tessol-tools(\.min)?\.js.*$/, 'brand/' + k + '.json').replace(/\/\/[a-z]+\.jsdelivr\.net\//, '//' + H[i] + '.jsdelivr.net/')).then(function (r) { if (r.status === 404) return null; if (!r.ok) throw 0; return r.json(); }).catch(function () { if (++i < H.length) return g(); return null; }); } return g(); }
  function go(first) { var m = RE.exec(location.pathname); if (on || !m) return; on = true; var k = m[1].toLowerCase();
    if (first === true && window.fetch && document.querySelector('section.brands-hero')) { veil(); var p = data(k); window.__tbiJ = { k: k, p: p }; p.then(function (d) { if (!d) show(); }); }
    var u = src.replace(/tessol-tools(\.min)?\.js.*$/, 'tessol-brand.min.js'), t = 0; (function ld() { var s = document.createElement('script'); s.src = u.replace(/\/\/[a-z]+\.jsdelivr\.net\//, '//' + H[t] + '.jsdelivr.net/'); s.onerror = function () { if (++t < H.length) setTimeout(ld, 400); else show(); }; document.body.appendChild(s); })(); }
  if (document.body) go(true); else document.addEventListener('DOMContentLoaded', function () { go(true); }); document.addEventListener('hah:content-swapped', function () { setTimeout(go, 60); }); })();

/* 제품 상세 이미지: 긴 이미지 한 장을 여러 장으로 나눠 올린 것을 한 장으로 이어 붙여 보이게 한다 (2026-12-26) */
(function () { if (window.__TT_JOIN) return; window.__TT_JOIN = 1;
  var P = '.editorjs-content .image-tool.tt-j';
  function css() { if (document.getElementById('tt-join-css')) return; var s = document.createElement('style'); s.id = 'tt-join-css';
    s.textContent = P + ' .image-tool__image{width:100%!important;margin:0!important;border-radius:0!important}' + P + ' .image-tool__image::after{display:none!important}' + P + ' .image-tool__image img{width:100%!important;max-width:100%!important;max-height:none!important;height:auto!important;border-radius:0!important}' + P + '.tt-jn{margin-top:-1px!important;padding-top:0!important}'; document.head.appendChild(s); }
  function img(e) { return e.querySelector('.image-tool__image img'); }
  function pair(a, b) { var x = img(a), y = img(b); if (!x || !y || !x.naturalWidth || !y.naturalWidth) return;
    if (x.naturalWidth === y.naturalWidth && Math.abs(x.naturalHeight - y.naturalHeight) < 3 && x.naturalHeight > 600) { a.classList.add('tt-j'); b.classList.add('tt-j', 'tt-jn'); } }
  function run() { if (/\/ncd[^\/]*\/?$/.test(location.pathname)) return; /* NCD는 서로 다른 배선도라 제외 */ var l = document.querySelectorAll('.page-product-view .editorjs-content .image-tool--stretched + .image-tool--stretched, .pview-info .editorjs-content .image-tool--stretched + .image-tool--stretched'); if (!l.length) return; css();
    [].forEach.call(l, function (b) { if (b.__ttj) return; b.__ttj = 1; var a = b.previousElementSibling; [a, b].forEach(function (e) { var i = img(e); if (i && !i.naturalWidth) { i.addEventListener('load', function () { pair(a, b); }); } }); pair(a, b); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  document.addEventListener('hah:content-swapped', function () { setTimeout(run, 60); });
})();

/* 12-27 도구(/tools/)·산업별 솔루션(/guide/product-finder) 화면 밀림 방지: 하단스크립트가 본문을 잠깐 가려 두고(html.tt-w0), 화면이 다 그려지면 여기서 보이게 함. 실패해도 하단스크립트가 2.5초 뒤 풀어 줌 */
(function () { var de = document.documentElement; if (!de.classList.contains('tt-w0')) return; var n = 0; (function ck() { var pf = /^\/guide\/product-finder/.test(location.pathname), ok = pf ? document.querySelector('.pf-side') : (de.classList.contains('tt-page') || !/^\/tools\//.test(location.pathname)); if (ok || ++n > 40) de.classList.remove('tt-w0'); else setTimeout(ck, 60); })(); })();

/* 12-27 표 머리행을 옅은 회청색·짙은 글자로 바꾸면서, 비교표(고정 판 모듈)의 머리행 흰 글자를 짙은 글자로 맞춤 */
(function () { if (document.getElementById('tcmp-fix')) return; var s = document.createElement('style'); s.id = 'tcmp-fix'; s.textContent = 'html body .tcmp thead th,html body .tcmp thead .tcmp__n{color:#0E1A24!important}html body .tcmp thead :is(.tcmp__g,.tcmp__b){color:#5b6675!important}'; document.head.appendChild(s); })();
