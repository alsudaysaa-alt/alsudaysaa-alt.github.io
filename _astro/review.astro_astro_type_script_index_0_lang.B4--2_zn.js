import{r as e}from"./api.ROt_ILrx.js";import{n as t}from"./member.fREr63HF.js";import{a as n,c as r,i,l as a,n as o,o as s}from"./work.B628DVde.js";var c=document.getElementById(`page`),l=``;async function u(){let{uid:d,perms:f}=await r();if(!f.has(`approvals.review`)){c.innerHTML=`<h1>صندوق المراجعة</h1>${a(f,`/review/`)}<p class="empty">هذي الصفحة للقادة.</p>`;return}let[{data:p},{data:m},{data:h},{data:g},{data:_},{data:v}]=await Promise.all([t.from(`task_submissions`).select(`*`).eq(`status`,`submitted`).order(`created_at`),t.from(`hour_logs`).select(`*`).eq(`status`,`pending`).order(`created_at`),t.from(`report_versions`).select(`*`).eq(`status`,`submitted`).order(`created_at`),t.rpc(`member_directory`),t.from(`tasks`).select(`id, title`),t.from(`reports`).select(`id, title, kind, created_by`)]),y=new Map((g??[]).map(e=>[e.id,e.full_name])),b=new Map((_??[]).map(e=>[e.id,e.title])),x=new Map((v??[]).map(e=>[e.id,e])),S=e=>e!==d,C=(e,t)=>`<div class="review-actions" data-kind="${e}" data-id="${t}">
      <button class="btn s-ok-btn" data-d="approved">اعتماد</button>
      <button class="btn s-warn-btn" data-d="changes_requested">طلب تعديل</button>
      <button class="btn s-bad-btn" data-d="rejected">رفض</button></div>`,w=await Promise.all((p??[]).filter(e=>S(e.member_id)).map(async t=>`<div class="card manage-item"><div class="card-body">
      <strong>${e(b.get(t.task_id)??`مهمة`)}</strong>
      <span class="muted">${e(y.get(t.member_id)??``)} · النسخة ${t.version} · ${n(t.created_at)}</span>
      ${t.note?`<p>${e(t.note)}</p>`:``}${await o(t.attachment)}
      ${C(`task`,t.id)}</div></div>`)),T=await Promise.all((m??[]).filter(e=>S(e.member_id)&&e.logged_by!==d).map(async t=>`<div class="card manage-item"><div class="card-body">
      <strong>${e(y.get(t.member_id)??``)} · ${s(t.minutes)} ساعة</strong>
      <span class="muted">${e(t.work_type)} · ${n(t.work_date)} · سجّلها ${e(y.get(t.logged_by)??``)}</span>
      ${t.dispute_note?`<div class="review-note">اعتراض العضو: ${e(t.dispute_note)}</div>`:``}
      ${await o(t.attachment)}
      ${C(`hours`,t.id)}</div></div>`)),E=await Promise.all((h??[]).filter(e=>S(x.get(e.report_id)?.created_by??``)).map(async t=>{let r=x.get(t.report_id);return`<div class="card manage-item"><div class="card-body">
        <strong>${e(r?.title??``)} <span class="muted">(${r?.kind===`design`?`ملف تصميم`:`تقرير`})</span></strong>
        <span class="muted">${e(y.get(r?.created_by??``)??``)} · النسخة ${t.version} · ${n(t.created_at)}</span>
        ${t.summary?`<p>${e(t.summary)}</p>`:``}${await o(t.attachment)}
        ${C(`report`,t.id)}</div></div>`})),D=w.length+T.length+E.length;c.innerHTML=`
    <h1>صندوق المراجعة</h1>
    ${a(f,`/review/`)}
    ${l?`<p class="notice ok">${e(l)}</p>`:``}
    <p class="muted">${D.toLocaleString(`ar-SA`)} عنصر بانتظار قرارك. «طلب تعديل» و«رفض» يحتاجون ملاحظة توصل للعضو.</p>
    <h2>الأعمال المسلّمة (${w.length.toLocaleString(`ar-SA`)})</h2><div class="manage-list">${w.join(``)||`<p class="empty">لا يوجد.</p>`}</div>
    <h2 style="margin-top:1.5rem">الساعات (${T.length.toLocaleString(`ar-SA`)})</h2><div class="manage-list">${T.join(``)||`<p class="empty">لا يوجد.</p>`}</div>
    <h2 style="margin-top:1.5rem">التقارير والملفات (${E.length.toLocaleString(`ar-SA`)})</h2><div class="manage-list">${E.join(``)||`<p class="empty">لا يوجد.</p>`}</div>
    <p id="err" class="notice err" hidden></p>`;let O={task:[`task_review`,`p_submission`],hours:[`hours_review`,`p_log`],report:[`report_review`,`p_version`]};c.querySelectorAll(`.review-actions`).forEach(e=>e.querySelectorAll(`button`).forEach(n=>n.addEventListener(`click`,async()=>{let r=n.dataset.d,a=null;if(r!==`approved`&&(a=prompt(r===`rejected`?`سبب الرفض:`:`وش التعديل المطلوب؟`),!a?.trim()))return;let[o,s]=O[e.dataset.kind],{error:d}=await t.rpc(o,{[s]:Number(e.dataset.id),p_decision:r,p_note:a});if(d){let e=c.querySelector(`#err`);e.hidden=!1,e.textContent=i(d)}else l=r===`approved`?`اعتُمد ✓`:`انرسلت ملاحظتك للعضو.`,u()})))}u().catch(()=>{});