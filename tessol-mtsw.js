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
