// 180_old_docs_upload.js — 구 홈페이지 '제품 자료' 중 신규 상품에 빠진 파일을 CMS 제품 자료 칸에 추가합니다.
// 파일은 같은 서버의 /data/item/... 원본을 그대로 올리고(19MB 초과 27건은 같은 주소 링크), 썸네일은 구 사이트 썸네일을 씁니다.
// 기존 자료 칸은 지우거나 바꾸지 않습니다(doc_del 미전송, 저장 뒤 칸 수 확인). 완료 기록: localStorage old_docs_v1.
// 사용: await __ODload('<gzip base64 데이터>') 뒤  await __ODrun({mode:'dry'|'live', only:[it_no...], limit:N})
(() => {
  const O = location.origin, P = O + '/cms/web/products/shopitem/write_docs/';
  const KEY = 'old_docs_v1';
  window.__OD = window.__OD || { data: [] };
  window.__ODload = async b64 => { const bin = Uint8Array.from(atob(b64), ch => ch.charCodeAt(0)); const txt = await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).text(); window.__OD.data = JSON.parse(txt); return window.__OD.data.length; };
  const done = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } };
  const mark = (k, v) => { const d = done(); d[k] = v; localStorage.setItem(KEY, JSON.stringify(d)); };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const getDoc = async u => { const r = await fetch(u, { credentials: 'same-origin', cache: 'no-store' }); if (!r.ok) throw new Error('GET ' + r.status + ' ' + u); return new DOMParser().parseFromString(await r.text(), 'text/html'); };
  const formOf = d => d.querySelector('form[enctype="multipart/form-data"]') || d.querySelector('form');
  const base = p => decodeURIComponent(p.split('/').pop());
  const enc = p => p.split('/').map(s => encodeURIComponent(s)).join('/');
  const rowsOf = f => [...f.querySelectorAll('[data-doc-row]')].map(r => ({ title: (r.querySelector('[name="doc_title[]"]') || {}).value || '', link: (r.querySelector('[name="doc_link[]"]') || {}).value || '', text: r.textContent.replace(/\s+/g, ' ') }));
  const has = (rows, d) => rows.some(r => r.title === d[0] && (r.link.endsWith(d[1]) || r.link.endsWith(enc(d[1])) || r.text.includes(base(d[1]))));
  function card(d, brand) { // 썸네일이 없거나 깨진 자료: 흰 바탕 글자 카드(브랜드·자료 이름·파일 형식)
    const c = document.createElement('canvas'); c.width = 320; c.height = 448; const x = c.getContext('2d');
    x.fillStyle = '#fff'; x.fillRect(0, 0, 320, 448); x.strokeStyle = '#c8ced6'; x.lineWidth = 2; x.strokeRect(1, 1, 318, 446);
    x.fillStyle = '#154670'; x.font = '600 26px sans-serif'; x.fillText(brand || '', 28, 64);
    x.fillStyle = '#282828'; x.font = '20px sans-serif'; const t = d[0]; for (let i = 0; i * 14 < t.length && i < 5; i++) x.fillText(t.slice(i * 14, i * 14 + 14), 28, 120 + i * 30);
    x.fillStyle = '#6e6e6e'; x.fillText((d[1].split('.').pop() || '').toUpperCase() + ' 파일', 28, 416); return c;
  }
  async function thumbFile(d, brand) {
    let bm = null;
    if (d[2]) { try { const r = await fetch(O + enc(d[2]), { cache: 'no-store' }); if (r.ok) bm = await createImageBitmap(await r.blob()); } catch (e) { bm = null; } }
    if (!bm) bm = card(d, brand); const s = Math.min(1, 480 / bm.width);
    const c = document.createElement('canvas'); c.width = Math.round(bm.width * s); c.height = Math.round(bm.height * s);
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(bm, 0, 0, c.width, c.height);
    const jb = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.85));
    return new File([jb], base(d[1]).replace(/\.[^.]+$/, '') + '_thumb.jpg', { type: 'image/jpeg' });
  }
  async function srcFile(d) {
    const r = await fetch(O + enc(d[1]), { cache: 'no-store' }); if (!r.ok) throw new Error('원본 ' + r.status + ' ' + d[1]);
    const b = await r.blob(); if (Math.abs(b.size - d[3]) > 16) throw new Error('원본 크기 다름 ' + d[1] + ' ' + b.size + '/' + d[3]);
    return new File([b], base(d[1]), { type: b.type || 'application/octet-stream' });
  }
  async function one(itNo, brand, docs, live) {
    const f = formOf(await getDoc(P + itNo));
    if (!f || !f.querySelector('[name="it_no"]') || f.querySelector('[name="it_no"]').value !== String(itNo)) throw new Error('STOP: 상품 ' + itNo + ' 폼 없음');
    const rows = rowsOf(f); const todo = docs.filter(d => !has(rows, d));
    if (!todo.length) return { s: 'already', n: 0 };
    if (!live) return { s: 'dry', n: todo.length, have: rows.length, add: todo.map(d => d[0] + (d[4] === 1 ? '(링크)' : '')) };
    const empty = () => new File([], '', { type: 'application/octet-stream' });
    const fd = new FormData();
    for (const [k, v] of new FormData(f).entries()) { if (k === 'doc_del[]') continue; if (v instanceof File) fd.append(k, v, v.name); else fd.append(k, v); }
    for (const d of todo) {
      const t = await thumbFile(d, brand);
      fd.append('doc_if_id[]', '0'); fd.append('doc_title[]', d[0]); fd.append('doc_thumb[]', t, t.name); fd.append('doc_thumb_link[]', '');
      if (d[4] === 1) { fd.append('doc_file[]', empty(), ''); fd.append('doc_link[]', enc(d[1])); }
      else { const s = await srcFile(d); fd.append('doc_file[]', s, s.name); fd.append('doc_link[]', ''); }
    }
    const r = await fetch(new URL(f.getAttribute('action') || (P + itNo), O).href, { method: 'POST', body: fd, credentials: 'same-origin' });
    const v = formOf(await getDoc(P + itNo)); const after = rowsOf(v);
    if (after.length < rows.length) throw new Error('STOP: 상품 ' + itNo + ' 기존 자료 칸 수가 줄었음');
    const miss = todo.filter(d => !has(after, d));
    if (!r.ok || miss.length) return { s: 'FAIL', http: r.status, before: rows.length, after: after.length, miss: miss.map(d => d[0]) };
    return { s: 'added', n: todo.length, before: rows.length, after: after.length };
  }
  window.__ODrun = async (o = {}) => {
    const live = o.mode === 'live'; const D = done(); const log = [];
    let list = window.__OD.data.filter(([no]) => !o.only || o.only.map(String).includes(String(no)));
    if (live) list = list.filter(([no]) => !(D[no] && D[no].s === 'added') && !(D[no] && D[no].s === 'already'));
    if (o.limit) list = list.slice(0, o.limit);
    let streak = 0;
    for (const [no, brand, docs] of list) {
      try { const res = await one(no, brand, docs, live); log.push({ no, ...res }); if (live) mark(no, { s: res.s, n: res.n, at: Date.now(), miss: res.miss });
        streak = res.s === 'FAIL' ? streak + 1 : 0; if (streak >= 3) { log.push({ stop: '연속 실패 3회' }); break; } }
      catch (e) { log.push({ no, s: 'ERROR', e: String(e.message || e) }); if (/STOP:/.test(String(e))) break; streak++; if (streak >= 3) break; await sleep(15000); }
      window.__ODlast = log; await sleep(o.wait || (live ? 1500 : 300));
    }
    return log;
  };
  return 'ready ' + window.__OD.data.length;
})();
