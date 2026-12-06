import{r as e}from"./api.CiBy7819.js";import{n as t}from"./member.fREr63HF.js";import{a as n,i as r,l as i,n as a,r as o,s}from"./work.B-7vBUAs.js";import{n as c}from"./dialog.CurN2mjt.js";var l=document.getElementById(`page`),u=``,d=``;async function f(){let{uid:p,perms:m,me:h}=await i(),{data:g}=await t.from(`members`).select(`committees!committee_id(slug)`).eq(`id`,p).maybeSingle(),_=g?.committees?.slug===`hr`,v=_&&[`leader`,`vice_leader`].includes(h.role_key),y=_&&(v||h.role_key===`hr_member`),b=m.has(`approvals.review`);if(!b&&!y){l.innerHTML=`<h1>صندوق المراجعة</h1><p class="empty">هذي الصفحة للقادة وأعضاء الموارد.</p>`;return}let[{data:x},{data:S},{data:C},{data:w},{data:T},{data:E},{data:D}]=await Promise.all([b?t.from(`task_submissions`).select(`*`).eq(`status`,`submitted`).order(`created_at`):Promise.resolve({data:[]}),y?t.rpc(`hours_review_queue`):Promise.resolve({data:[]}),b?t.from(`report_versions`).select(`*`).eq(`status`,`submitted`).order(`created_at`):Promise.resolve({data:[]}),t.rpc(`member_directory`),t.from(`tasks`).select(`id, title`),t.from(`reports`).select(`id, title, kind, created_by`),y?t.rpc(`hours_decisions`,{p_limit:300}):Promise.resolve({data:[]})]),O=new Map((w??[]).map(e=>[e.id,e.full_name])),k=new Map((T??[]).map(e=>[e.id,e.title])),A=new Map((E??[]).map(e=>[e.id,e])),j=e=>e!==p,M=(e,t)=>`<div class="review-actions" data-kind="${e}" data-id="${t}">
      <button class="btn s-ok-btn" data-d="approved">اعتماد</button>
      <button class="btn s-warn-btn" data-d="changes_requested">طلب تعديل</button>
      <button class="btn s-bad-btn" data-d="rejected">رفض</button></div>`,N=await Promise.all((x??[]).filter(e=>j(e.member_id)).map(async t=>`<div class="card manage-item"><div class="card-body">
      <strong>${e(k.get(t.task_id)??`مهمة`)}</strong>
      <span class="muted">${e(O.get(t.member_id)??``)} · النسخة ${t.version} · ${n(t.created_at)}</span>
      ${t.note?`<p>${e(t.note)}</p>`:``}${await a(t.attachment)}
      ${M(`task`,t.id)}</div></div>`)),P=await Promise.all((S??[]).map(async t=>`<div class="card manage-item"><div class="card-body">
      <strong>${e(t.full_name)} — ${s(t.minutes)}</strong>
      <span class="muted">${e(t.work_type)} · ${n(t.work_date)}${t.committee?` · `+e(t.committee):``}</span>
      ${t.attachment?await a(t.attachment):``}
      ${M(`hours`,t.log_id)}</div></div>`)),F=(D??[]).filter(e=>e.status!==`pending`||v),I=(w??[]).filter(e=>e.role_key===`hr_member`).map(e=>[e.id,e.full_name]).sort((e,t)=>e[1].localeCompare(t[1],`ar`)),L=d?F.filter(e=>e.reviewer_id===d):F,R=y?`<section class="card" style="margin-top:1.5rem"><div class="card-body">
      <h2 class="me-h">سجل القبول <span class="pill">${L.length.toLocaleString(`ar-SA`)}</span></h2>
      <p class="muted small">${v?`قرارات أعضاء الموارد: اختر عضو موارد وتشوف وش قبل أو رفض. تقدر تحذف أي تسجيل انسجّل أو انقبل بالغلط.`:`الساعات اللي قبلتها أو رفضتها أنت. تقدر تحذف اللي قررت عليه بالغلط.`} الحذف يوصل للعضو مع السبب.</p>
      ${v&&I.length?`<div class="chips" role="group" aria-label="اختر عضو الموارد">${[[``,`كل أعضاء الموارد`],...I].map(([t,n])=>{let r=t?F.filter(e=>e.reviewer_id===t).length:F.length;return`<button type="button" class="chip${t===d?` active`:``}" data-who="${t}" aria-pressed="${t===d}">${e(n)} <span class="chip-n">${r.toLocaleString(`ar-SA`)}</span></button>`}).join(``)}</div>`:``}
      <div style="overflow-x:auto"><table class="me-table stack-table"><thead><tr><th>العضو</th><th>المهمة</th><th>المدة</th><th>الحالة</th><th>قرّرها</th><th></th></tr></thead><tbody>
      ${L.map(t=>`<tr>
        <td><strong>${e(t.full_name)}</strong><div class="muted small">${e(t.committee??``)}</div></td>
        <td data-label="المهمة">${e(t.work_type)}<div class="muted small">${n(t.work_date)}</div></td>
        <td data-label="المدة">${s(t.minutes)}</td>
        <td data-label="الحالة">${o(t.status)}${t.review_note?`<div class="review-note">${e(t.review_note)}</div>`:``}</td>
        <td data-label="قرّرها">${t.reviewer?e(t.reviewer)+`<div class="muted small">${t.reviewed_at?n(t.reviewed_at):``}</div>`:`<span class="muted">لسا</span>`}</td>
        <td>${t.can_delete?`<button class="btn s-bad-btn small-btn" data-del="${t.log_id}" data-who="${e(t.full_name)}">حذف</button>`:``}</td></tr>`).join(``)||`<tr><td colspan="6" class="muted">لا يوجد.</td></tr>`}</tbody></table></div>
    </div></section>`:``,z=await Promise.all((C??[]).filter(e=>j(A.get(e.report_id)?.created_by??``)).map(async t=>{let r=A.get(t.report_id);return`<div class="card manage-item"><div class="card-body">
        <strong>${e(r?.title??``)} <span class="muted">(${r?.kind===`design`?`ملف تصميم`:`تقرير`})</span></strong>
        <span class="muted">${e(O.get(r?.created_by??``)??``)} · النسخة ${t.version} · ${n(t.created_at)}</span>
        ${t.summary?`<p>${e(t.summary)}</p>`:``}${await a(t.attachment)}
        ${M(`report`,t.id)}</div></div>`})),B=N.length+P.length+z.length;l.innerHTML=`
    <h1>صندوق المراجعة</h1>
    ${u?`<p class="notice ok" role="status">${e(u)}</p>`:``}
    <p class="muted">${B.toLocaleString(`ar-SA`)} عنصر بانتظار قرارك. «طلب تعديل» و«رفض» يحتاجون ملاحظة توصل للعضو.</p>
    ${b?`<h2>الأعمال المسلّمة (${N.length.toLocaleString(`ar-SA`)})</h2><div class="manage-list">${N.join(``)||`<p class="empty">لا يوجد.</p>`}</div>`:``}
    ${y?`<h2 style="margin-top:1.5rem">الساعات (${P.length.toLocaleString(`ar-SA`)})</h2><div class="manage-list">${P.join(``)||`<p class="empty">لا يوجد.</p>`}</div>`:``}
    ${b?`<h2 style="margin-top:1.5rem">التقارير والملفات (${z.length.toLocaleString(`ar-SA`)})</h2><div class="manage-list">${z.join(``)||`<p class="empty">لا يوجد.</p>`}</div>`:``}
    ${R}
    <p id="err" class="notice err" hidden></p>`;let V=e=>{let t=l.querySelector(`#err`);t.hidden=!1,t.textContent=e,t.scrollIntoView({block:`center`})};l.querySelectorAll(`.chip[data-who]`).forEach(e=>e.addEventListener(`click`,()=>{d=e.dataset.who??``,u=``,f().then(()=>l.querySelector(`.chips`)?.scrollIntoView({block:`start`}))})),l.querySelectorAll(`[data-del]`).forEach(e=>e.addEventListener(`click`,async()=>{let n=await c(`سبب حذف تسجيل ${e.dataset.who} (يوصل له):`);if(!n?.trim())return;let{error:i}=await t.rpc(`hours_delete`,{p_log:Number(e.dataset.del),p_reason:n});if(i)return V(r(i));u=`انحذف تسجيل ${e.dataset.who} ووصله السبب.`,f()}));let H={task:[`task_review`,`p_submission`],hours:[`hours_review`,`p_log`],report:[`report_review`,`p_version`]};l.querySelectorAll(`.review-actions`).forEach(e=>e.querySelectorAll(`button`).forEach(n=>n.addEventListener(`click`,async()=>{let i=n.dataset.d,a=null;if(i!==`approved`&&(a=await c(i===`rejected`?`سبب الرفض:`:`وش التعديل المطلوب؟`),!a?.trim()))return;let[o,s]=H[e.dataset.kind],{error:d}=await t.rpc(o,{[s]:Number(e.dataset.id),p_decision:i,p_note:a});if(d){let e=l.querySelector(`#err`);e.hidden=!1,e.textContent=r(d)}else u=i===`approved`?`اعتُمد ✓`:`انرسلت ملاحظتك للعضو.`,f()})))}f().catch(()=>{});