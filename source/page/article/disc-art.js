{
  for (const t of document.querySelectorAll('table.stack')) { const h = [...t.rows[0].cells].map(c => c.textContent); for (const r of [...t.rows].slice(1)) [...r.cells].forEach((c, i) => c.dataset.l = h[i] || ''); }
  const g = document.getElementById('g');
  const step = d => { const f = g.querySelector('figure'); g.scrollBy({left: d * (f.offsetWidth + 12), behavior: 'smooth'}); };
  document.getElementById('prev').addEventListener('click', () => step(-1));
  document.getElementById('next').addEventListener('click', () => step(1));
  g.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });
  for (const b of document.querySelectorAll('.copy')) b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(document.getElementById(b.dataset.for).textContent); b.textContent = 'Copied'; }
    catch { b.textContent = '選択してコピー'; }
    setTimeout(() => b.textContent = 'Copy', 1600);
  });
}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const el=document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));if(!el)return;e.preventDefault();el.scrollIntoView({behavior:'smooth',block:'start'});history.replaceState(null,'',a.getAttribute('href'));});
