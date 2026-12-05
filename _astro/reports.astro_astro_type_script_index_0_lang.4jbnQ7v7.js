import{r as e}from"./api.ROt_ILrx.js";import{n as t}from"./member.fREr63HF.js";import{a as n,c as r,i,l as a,n as o,r as s,s as c,t as l}from"./work.B628DVde.js";var u=document.getElementById(`page`),d=``;async function f(){let{uid:p,perms:m}=await r(),[{data:h},{data:g}]=await Promise.all([t.from(`reports`).select(`*`).eq(`created_by`,p).order(`created_at`,{ascending:!1}),t.from(`report_versions`).select(`*`).order(`version`,{ascending:!1})]),_=g??[],v=await Promise.all((h??[]).map(async t=>{let r=_.filter(e=>e.report_id===t.id),i=await Promise.all(r.map(async t=>`<li>النسخة ${t.version} · ${n(t.created_at)} ${s(t.status)} ${await o(t.attachment)}
      ${t.review_note?`<div class="review-note">«${e(t.review_note)}»</div>`:``}</li>`)),a=t.status===`changes_requested`||t.status===`rejected`;return`<div class="card manage-item"><div class="card-body">
      <div class="row-between"><strong>${e(t.title)} <span class="muted">(${t.kind===`design`?`ملف تصميم`:`تقرير`})</span></strong>${s(t.status)}</div>
      <ul class="versions">${i.join(``)}</ul>
      ${a?`<form class="form resubmit" data-report="${t.id}" data-kind="${t.kind}">
        <label>ملخص النسخة الجديدة<textarea name="summary" maxlength="2000"></textarea></label>${l(`الملف (إلزامي)`)}
        <button class="btn btn-primary">رفع نسخة جديدة</button></form>`:``}
    </div></div>`}));u.innerHTML=`
    <h1>التقارير والملفات</h1>
    ${a(m,`/reports/`)}
    ${d?`<p class="notice ok">${e(d)}</p>`:``}
    ${m.has(`reports.upload`)?`
    <form class="form card" style="padding:1.2rem" id="new">
      <h2 style="margin:0">رفع تقرير أو ملف تصميم</h2>
      <label>النوع<select name="kind"><option value="report">تقرير</option><option value="design">ملف تصميم</option></select></label>
      <label>العنوان<input name="title" required minlength="3" maxlength="140"></label>
      <label>ملخص<textarea name="summary" maxlength="2000"></textarea></label>
      ${l(`الملف (إلزامي)`)}
      <button class="btn btn-primary">أرسل للقائد</button>
    </form>`:``}
    <h2 style="margin-top:2rem">سجل النسخ</h2>
    <div class="manage-list">${v.join(``)||`<p class="empty">ما رفعت شيء للحين.</p>`}</div>
    <p id="err" class="notice err" hidden></p>`;let y=e=>{let t=u.querySelector(`#err`);t.hidden=!1,t.textContent=e,t.scrollIntoView({block:`center`})},b=async(e,n)=>{let r=new FormData(e),a=e.querySelector(`button.btn-primary`);a.disabled=!0;try{let a=await c(e,p,`reports`,!0),{error:o}=await t.rpc(`report_submit`,{p_report:n,p_kind:String(r.get(`kind`)??e.dataset.kind??`report`),p_title:String(r.get(`title`)??`نسخة`),p_summary:String(r.get(`summary`)??``),p_attachment:a});if(o)throw Error(i(o));d=`انرسل للقائد للمراجعة.`,f()}catch(e){a.disabled=!1,y(e.message)}};u.querySelector(`#new`)?.addEventListener(`submit`,e=>{e.preventDefault(),b(e.target,null)}),u.querySelectorAll(`.resubmit`).forEach(e=>e.addEventListener(`submit`,t=>{t.preventDefault(),b(e,Number(e.dataset.report))}))}f().catch(()=>{});