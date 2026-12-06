import{r as e}from"./api.CiBy7819.js";var t=`https://uxpttezlvafhjfogtkhr.supabase.co`,n=`sb_publishable_GDl_p9fHYsLiKGrmiOZaLA_WoNxl0JC`,r=e=>`${t}/storage/v1/object/public/newsletter/${e.file.path.split(`/`).map(encodeURIComponent).join(`/`)}`,i=e=>e.file.mime.startsWith(`image/`),a=(e,t)=>new Date(e+`T12:00:00Z`).toLocaleDateString(`ar-SA-u-ca-gregory-nu-arab`,{timeZone:`UTC`,...t}),o=e=>new Date(e+`T12:00:00Z`).toLocaleDateString(`ar-SA-u-ca-islamic-umalqura-nu-arab`,{timeZone:`UTC`,day:`numeric`,month:`long`,year:`numeric`});async function s(e=1){try{let r=await fetch(`${t}/rest/v1/newsletters?select=*&order=issue_date.desc,id.desc&limit=${e}`,{headers:{apikey:n}});return r.ok?await r.json():[]}catch{return[]}}function c(t,n={}){let s=(t.headlines??``).split(/\r?\n/).map(e=>e.trim()).filter(Boolean).slice(0,n.compact?4:12),c=r(t),l=i(t)?`افتح العدد بحجم كامل`:`اقرأ العدد كاملاً (PDF)`;return`<article class="paper${n.compact?` paper-compact`:``}" aria-label="النشرة الأسبوعية، العدد ${t.issue_no}">
    <header class="paper-mast">
      <h2 class="paper-name">النشرة الأسبوعية</h2>
      <div class="paper-sub">نادي الفعاليات السياحية · تصدرها لجنة الموارد</div>
    </header>
    <div class="paper-strip"><span>${e(o(t.issue_date))}</span><span>العدد ${t.issue_no.toLocaleString(`ar-SA`)}</span><span>${e(a(t.issue_date,{day:`numeric`,month:`long`,year:`numeric`}))}</span></div>
    <h3 class="paper-title">${e(t.title)}</h3>
    ${n.compact?`<details class="paper-more"><summary><span class="more-open">إظهار المزيد ▾</span><span class="more-close">إخفاء ▴</span></summary>`:``}
    <div class="paper-body${i(t)?` with-image`:``}">
      ${s.length?`<ul class="paper-heads">${s.map(t=>`<li>${e(t)}</li>`).join(``)}</ul>`:``}
      ${i(t)?`<a class="paper-photo" href="${e(c)}" target="_blank" rel="noopener"><img src="${e(c)}" alt="صفحة العدد ${t.issue_no}" loading="lazy"></a>`:``}
    </div>
    <footer class="paper-foot">
      <a class="btn btn-primary" href="${e(n.link??c)}" ${n.link?``:`target="_blank" rel="noopener"`}>${n.link?`اقرأ النشرة`:l}</a>
    </footer>
    ${n.compact?`</details>`:``}
  </article>`}function l(t,n=``){return`<li class="issue-card"><a href="${e(r(t))}" target="_blank" rel="noopener">
      <span class="issue-no">${t.issue_no.toLocaleString(`ar-SA`)}</span>
      <span><strong>${e(t.title)}</strong><span class="muted small">${e(a(t.issue_date,{day:`numeric`,month:`long`,year:`numeric`}))} · ${i(t)?`صورة`:`PDF`}</span></span>
    </a>${n}</li>`}export{l as n,c as r,s as t};