/* TESSOL 제품 비교표 — 상세 사양표 뒤에 같은 시리즈·유사 제품 비교를 붙인다 */
(function(){
  if(window.__TESSOL_CMP)return;window.__TESSOL_CMP=1;
  var BASE=window.__TESSOL_CMP_BASE||'';
  var G=['현재 보는 제품','같은 시리즈','다른 브랜드'];
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function key(){var m=location.pathname.match(/^\/products\/[^\/]+\/[^\/]+\/([^\/?#]+)\/?$/);return m&&m[1]}
  function css(){if(document.getElementById('tcmp-css'))return;var s=document.createElement('style');s.id='tcmp-css';s.textContent=
  '.tcmp img,.tcmp-host img{filter:none!important;opacity:1!important;visibility:visible!important;transition:none!important}.tcmp{margin:48px 0 8px}.tcmp__lead{margin:0 0 18px}.tcmp__wrap{overflow-x:auto;-webkit-overflow-scrolling:touch;}'+
  '.tcmp table{border-collapse:collapse;width:100%;min-width:640px;table-layout:fixed;font-size:15px;line-height:1.55;color:#2B3640;font-variant-numeric:tabular-nums;margin:0!important}'+
  '.tcmp th,.tcmp td{padding:10px 16px;vertical-align:top;text-align:left;word-break:keep-all;overflow-wrap:anywhere}'+
  '.tcmp col.tcmp__lab{width:132px}'+
  ''+
  '.tcmp .tcmp__sticky{position:sticky;left:0;z-index:1}'+
  '.tcmp thead th{vertical-align:top!important;padding:14px 16px 16px!important}.tcmp thead th.tcmp__sticky{vertical-align:middle!important}.tcmp thead td.tcmp__pc{background:#fff!important;padding:0!important;border:0!important;border-bottom:1px solid #E1E6EB!important}.tcmp__img{display:block;height:170px;margin:0;background:#fff;box-sizing:border-box;padding:14px}'+
  '.tcmp__img img{width:100%!important;height:100%!important;max-width:none!important;object-fit:contain;margin:0!important;opacity:1!important;visibility:visible!important;display:block}'+
  '.tcmp__g{display:block;font-size:12px;font-weight:400;color:#5b6675;margin-bottom:2px}'+
  '.tcmp__b{display:block;font-size:12px;font-weight:700;color:#5b6675;letter-spacing:.02em;text-transform:uppercase}'+
  '.tcmp .tcmp__n{display:block;font-weight:700;color:#1f2a37!important;text-decoration:none!important;margin-top:2px}.tcmp__n:hover{text-decoration:underline}'+
  '.tcmp__cur .tcmp__n{color:#1f2a37}.tcmp td.tcmp__cur{color:#0E1A24}'+
  '.tcmp td.tcmp__na{color:#9aa3ad}.tcmp .tcmp__go{font-size:13px;color:#1f4e8c!important;text-decoration:none!important;font-weight:600}.tcmp__go:hover{text-decoration:underline}'+
  '.tcmp__note{margin:10px 0 0;font-size:13px;color:#5b6675}'+
  '.tcmp thead .tcmp__n,.tcmp thead th{color:#0E1A24!important}.tcmp thead .tcmp__g,.tcmp thead .tcmp__b{color:#5b6675}.tcmp td.tcmp__lab{font-weight:700}.tcmp__img,.tcmp__img img{border-radius:0!important}.tcmp thead a{display:block}'+
  '.tcmp--x thead th.tcmp__xh{padding:16px!important;vertical-align:bottom!important}.tcmp--x{margin-top:40px}'+
  '.tcmp__m{display:none}'+'@media(max-width:767px){.tcmp .tcmp__wrap{display:none!important}.tcmp__m{display:block}.tcmp-host .tcmp__wrap+.tcmp__m~*{}'+'.tcmp__pick{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:0 0 12px}.tcmp__pick button{display:block;border:0;border-bottom:3px solid transparent;background:#fff;padding:0 0 6px;text-align:center;font:inherit;cursor:pointer;color:#5b6675}'+'.tcmp__pick button[aria-selected=true]{color:#0E1A24;font-weight:700}.tcmp__pi{display:block;aspect-ratio:1/1;background:#fff;border:1px solid #E1E6EB;padding:6px;box-sizing:border-box}.tcmp__pi img,.tcmp__mi img{width:100%!important;height:100%!important;object-fit:contain;opacity:1!important;visibility:visible!important;margin:0!important;border-radius:0!important}'+'.tcmp__pl{margin:0 0 6px;font-size:13px;font-weight:700;color:#5b6675}.tcmp__pn{display:block;font-size:12px;line-height:1.3;margin-top:4px;word-break:break-all}'+'.tcmp__mh{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid #E1E6EB}.tcmp__mc{display:flex;flex-direction:column}.tcmp__mi{display:block;height:130px;padding:10px;box-sizing:border-box;background:#fff}'+'.tcmp__mt{flex:1;display:block;padding:10px 12px}.tcmp__mt .tcmp__g,.tcmp__mt .tcmp__b{color:rgba(255,255,255,.78)!important}.tcmp__mt .tcmp__n{color:#fff!important;font-size:14px!important;line-height:1.4}.tcmp__mc+.tcmp__mc .tcmp__mt{border-left:1px solid rgba(255,255,255,.2)}'+'.tcmp__ml{font-size:13px;font-weight:700;color:#0E1A24;padding:7px 12px}.tcmp__mv{display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #E1E6EB}.tcmp__mv span{padding:9px 12px;font-size:14px;line-height:1.5;color:#2B3640;word-break:keep-all;overflow-wrap:anywhere}.tcmp__mv span+span{border-left:1px solid #E1E6EB}'+'.tcmp .tcmp__mgo{display:block;margin-top:12px;font-size:14px;font-weight:700;color:#1f4e8c!important;text-decoration:none!important}}'+
  '@media(max-width:767px){.tcmp table{display:table!important;table-layout:fixed!important;width:auto!important;max-width:none!important;min-width:0!important}.tcmp col{width:156px!important}.tcmp col.tcmp__lab{width:92px!important}.tcmp td,.tcmp th{width:156px!important;min-width:156px!important;max-width:156px!important;box-sizing:border-box!important;white-space:normal!important;font-size:14px!important;line-height:1.5!important;padding:10px 12px!important;vertical-align:top!important}.tcmp thead td.tcmp__pc{padding:0!important}.tcmp .tcmp__n{font-size:14px!important}.tcmp .tcmp__sticky{width:92px!important;min-width:92px!important;max-width:92px!important}.tcmp__wrap{overflow-x:auto!important;max-width:100%!important}.tcmp thead{display:table-header-group!important}.tcmp tbody{display:table-row-group!important}.tcmp tr{display:table-row!important;margin:0!important;border:0!important;box-shadow:none!important;border-radius:0!important}.tcmp td,.tcmp th{display:table-cell!important}.tcmp td::before,.tcmp th::before{content:none!important;display:none!important}.tcmp .t-st{display:none!important}.tcmp__img{height:130px;padding:10px}.tcmp thead th{padding:12px 10px!important}.tcmp table{font-size:13px;min-width:0;width:auto}.tcmp th,.tcmp td{padding:10px 10px;min-width:150px;max-width:180px}.tcmp col.tcmp__lab{width:96px}.tcmp td.tcmp__lab,.tcmp thead th.tcmp__sticky{min-width:92px;max-width:96px}}';
  document.head.appendChild(s)}
  function anchor(root){
    var hs=root.querySelectorAll('h2,h3,h4'),i,h,t;
    for(i=0;i<hs.length;i++){h=hs[i];t=(h.textContent||'').replace(/\s+/g,'');
      if(/사양/.test(t)&&h.tagName!=='H4'){var n=h.nextElementSibling;while(n&&n.tagName!=='TABLE'&&!/^H[1-4]$/.test(n.tagName))n=n.nextElementSibling;if(n&&n.tagName==='TABLE')return n}}
    for(i=0;i<hs.length;i++){h=hs[i];if(h.tagName==='H4'&&/관련제품|FAQ/.test((h.textContent||'').replace(/\s+/g,'')))return{pre:h}}
    return null}
  function short(n,b){return n}
  function render(d,root){
    var cur=d.c[0],m=(d.m||cur.n);
    var h='<section class="tcmp" aria-label="비슷한 제품 비교">'+
      '<h4 class="ej-heading ej-heading--e4">비교</h4>'+
      '<h2 class="ej-heading ej-heading--e2">'+esc(m)+' 비교: 같은 시리즈·유사 제품</h2>'+
      '<p class="tcmp__lead">'+esc(d.l||'같은 시리즈 모델과 같은 분류의 다른 브랜드 제품을 각 제품 사양표 기준으로 나란히 정리했습니다. 제품명을 누르면 해당 제품의 상세 정보로 이동합니다.')+'</p>'+
      '<div class="tcmp__wrap"><table class="editorjs-table tq"><colgroup><col class="tcmp__lab">';
    d.c.forEach(function(){h+='<col>'});
    h+='</colgroup><thead><tr class="tcmp__photos"><td class="tcmp__sticky tcmp__pc" aria-hidden="true"></td>';
    d.c.forEach(function(c,i){
      var img='<span class="tcmp__img"><img src="'+esc(c.i)+'" alt="'+esc(c.n+' 외관')+'" width="150" height="150" loading="lazy" decoding="async"></span>';
      h+='<td class="tcmp__pc">'+(i===0?img:'<a href="'+esc(c.u)+'" tabindex="-1" aria-hidden="true">'+img+'</a>')+'</td>'});
    h+='</tr><tr><th class="tcmp__sticky" scope="col">제품</th>';
    d.c.forEach(function(c,i){
      var name=i===0?'<span class="tcmp__n">'+esc(c.n)+'</span>':'<a class="tcmp__n" href="'+esc(c.u)+'">'+esc(c.n)+'</a>';
      h+='<th scope="col"'+(i===0?' class="tcmp__cur" aria-current="page"':'')+'><span class="tcmp__g">'+G[c.g]+'</span><span class="tcmp__b">'+esc(c.b)+'</span>'+name+'</th>'});
    h+='</tr></thead><tbody>';
    d.r.forEach(function(r){h+='<tr><td class="tcmp__sticky tcmp__lab">'+esc(r[0])+'</td>';
      for(var j=1;j<r.length;j++)h+=r[j]?'<td'+(j===1?' class="tcmp__cur"':'')+'>'+esc(r[j])+'</td>':'<td class="tcmp__na">—</td>';h+='</tr>'});
    h+='<tr><td class="tcmp__sticky tcmp__lab">상세 정보</td>';
    d.c.forEach(function(c,i){h+='<td>'+(i===0?'<span class="tcmp__g">지금 보고 있는 제품입니다</span>':'<a class="tcmp__go" href="'+esc(c.u)+'">제품 상세 보기</a>')+'</td>'});
    h+='</tr></tbody></table></div><div class="tcmp__m"></div><p class="tcmp__note">— 표시는 해당 제품 사양표에 같은 항목이 없다는 뜻입니다. 사양은 모델·구성에 따라 다를 수 있어 견적 때 함께 확인해 드립니다.</p></section>';
    var w=document.createElement('div');w.className='tcmp-host';w.innerHTML=h;
    var a=anchor(root);
    if(a&&a.pre)a.pre.parentNode.insertBefore(w,a.pre);else if(a)a.parentNode.insertBefore(w,a.nextSibling);else root.appendChild(w);
    mob(d,w.querySelector('.tcmp'),1);
    if(d.x)renderX(d.x,w)}

  function renderX(x,host){
    var h='<section class="tcmp tcmp--x" aria-label="다른 회사 제품과 사양 비교">'+
      '<h4 class="ej-heading ej-heading--e4">경쟁 제품 비교</h4>'+
      '<h2 class="ej-heading ej-heading--e2">'+esc(x.t)+'</h2>'+
      '<p class="tcmp__lead">'+esc(x.l)+'</p>'+
      '<div class="tcmp__wrap"><table class="editorjs-table tq"><colgroup><col class="tcmp__lab">';
    x.c.forEach(function(){h+='<col>'});
    h+='</colgroup><thead><tr><th class="tcmp__sticky" scope="col">항목</th>';
    x.c.forEach(function(c,i){h+='<th scope="col" class="tcmp__xh"><span class="tcmp__b">'+esc(c.b)+'</span><span class="tcmp__n">'+esc(c.n)+'</span>'+(c.s?'<span class="tcmp__g">'+esc(c.s)+'</span>':'')+'</th>'});
    h+='</tr></thead><tbody>';
    x.r.forEach(function(r){h+='<tr><td class="tcmp__sticky tcmp__lab">'+esc(r[0])+'</td>';for(var j=1;j<r.length;j++)h+=r[j]?'<td>'+esc(r[j])+'</td>':'<td class="tcmp__na">—</td>';h+='</tr>'});
    h+='</tbody></table></div><p class="tcmp__note">'+esc(x.f)+'</p></section>';
    var w=document.createElement('div');w.className='tcmp-host';w.innerHTML=h;host.parentNode.insertBefore(w,host.nextSibling)}

  function mob(d,sec,sel){
    var box=sec.querySelector('.tcmp__m');if(!box)return;
    var lab=sec.querySelector('td.tcmp__lab'),hd=sec.querySelector('thead th.tcmp__sticky');
    var lb=lab?getComputedStyle(lab).backgroundColor:'#f4f6f8',hb=hd?getComputedStyle(hd).backgroundColor:'#0E1A24';
    var a=d.c[0],b=d.c[sel],h='';
    if(d.c.length>2){h+='<p class="tcmp__pl">비교할 제품 선택</p><div class="tcmp__pick" role="tablist" aria-label="비교할 제품 선택">';
      for(var i=1;i<d.c.length;i++){var c=d.c[i];h+='<button type="button" role="tab" aria-selected="'+(i===sel)+'" data-i="'+i+'"'+(i===sel?' style="border-color:'+hb+'"':'')+'><span class="tcmp__pi"><img src="'+esc(c.i)+'" alt="'+esc(c.n+' 외관')+'" loading="lazy" decoding="async"></span><span class="tcmp__pn">'+esc(c.mn||c.n)+'</span></button>'}
      h+='</div>'}
    function card(c,cur){return '<div class="tcmp__mc"><span class="tcmp__mi"><img src="'+esc(c.i)+'" alt="'+esc(c.n+' 외관')+'" loading="lazy" decoding="async"></span><span class="tcmp__mt" style="background:'+hb+'"><span class="tcmp__g">'+G[c.g]+'</span><span class="tcmp__b">'+esc(c.b)+'</span>'+(cur?'<span class="tcmp__n">'+esc(c.n)+'</span>':'<a class="tcmp__n" href="'+esc(c.u)+'">'+esc(c.n)+'</a>')+'</span></div>'}
    h+='<div class="tcmp__mh">'+card(a,1)+card(b,0)+'</div>';
    d.r.forEach(function(r){h+='<div class="tcmp__mr"><div class="tcmp__ml" style="background:'+lb+'">'+esc(r[0])+'</div><div class="tcmp__mv"><span>'+(r[1]?esc(r[1]):'—')+'</span><span>'+(r[sel+1]?esc(r[sel+1]):'—')+'</span></div></div>'});
    h+='<a class="tcmp__mgo" href="'+esc(b.u)+'">'+esc(b.n)+' 상세 보기</a>';
    box.innerHTML=h;
    box.querySelectorAll('.tcmp__pick button').forEach(function(bt){bt.onclick=function(){mob(d,sec,+bt.getAttribute('data-i'))}})}
  function run(){
    var k=key();if(!k)return;var root=document.querySelector('.pview-info [data-editorjs-root]')||document.querySelector('[data-editorjs-root]');
    if(!root||root.querySelector('.tcmp'))return;
    var go=function(d){if(d&&d.c&&d.c.length>1&&!root.querySelector('.tcmp')){css();render(d,root)}};
    if(window.__TESSOL_CMP_DATA){go(window.__TESSOL_CMP_DATA[k]);return}
    var AT={},nx=function(u){var m=String(u).match(/^https:\/\/([a-z]+\.jsdelivr\.net)\/gh\/([^@]+)@([0-9a-f]{7,40})\/(.+)$/);if(!m)return'';var a=AT[m[4]]=AT[m[4]]||[m[1]],h=['gcore.jsdelivr.net','fastly.jsdelivr.net','cdn.jsdelivr.net','raw'].filter(function(x){return a.indexOf(x)<0})[0];if(!h)return'';a.push(h);return h==='raw'?'https://raw.githubusercontent.com/'+m[2]+'/'+m[3]+'/'+m[4]:'https://'+h+'/gh/'+m[2]+'@'+m[3]+'/'+m[4]},
    gj=function(u){return fetch(u).then(function(r){if(r.status===404)return null;if(!r.ok)throw 0;return r.json()}).catch(function(e){var n=nx(u);if(!n)throw e;return gj(n)})};
    gj(BASE+'cmp/'+k+'.json').then(go).catch(function(){})}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  document.addEventListener('hah:content-swapped',function(){setTimeout(run,50)});
})();
