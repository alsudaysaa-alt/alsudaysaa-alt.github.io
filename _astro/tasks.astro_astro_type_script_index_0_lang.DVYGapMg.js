import{r as e}from"./api.CiBy7819.js";import{n as t}from"./member.fREr63HF.js";import{a as n,c as r,i,l as a,n as o,r as s,t as c,u as l}from"./work.B-7vBUAs.js";var u=document.getElementById(`page`),d=``;async function f(){let{uid:p,perms:m,me:h}=await a(),g=m.has(`tasks.publish`),[{data:_},{data:v},{data:y}]=await Promise.all([t.from(`tasks`).select(`*`).order(`created_at`,{ascending:!1}),t.from(`task_submissions`).select(`*`).eq(`member_id`,p).order(`version`,{ascending:!1}),t.from(`committees`).select(`id, name_ar`).order(`sort_order`)]),b=_??[],x=b.filter(e=>e.assignee_id===p),S=b.filter(e=>e.status===`open`&&e.committee_id===h.committee_id),C=g?b.filter(e=>e.created_by===p):[],w=e=>(v??[]).find(t=>t.task_id===e),T=await Promise.all(x.map(async t=>{let r=w(t.id),i=t.status===`in_progress`||t.status===`changes_requested`;return`<div class="card manage-item"><div class="card-body">
      <div class="row-between"><strong>${e(t.title)}</strong>${s(t.status)}</div>
      ${t.description?`<p class="muted">${e(t.description)}</p>`:``}
      ${t.due_at?`<span class="muted">الموعد: ${n(t.due_at)}</span>`:``}
      ${r?`<div class="sub-line">آخر تسليم: النسخة ${r.version} · ${await o(r.attachment)}${r.review_note?`<div class="review-note">ملاحظة القائد: «${e(r.review_note)}»</div>`:``}</div>`:``}
      ${i?`<form class="form submit-form" data-task="${t.id}">
          <label>ملاحظة<textarea name="note" maxlength="2000"></textarea></label>
          ${c(`العمل المنجز`)}
          <button class="btn btn-primary">${r?`رفع نسخة جديدة`:`تسليم العمل`}</button></form>`:``}
    </div></div>`}));u.innerHTML=`
    <h1>المهام</h1>
    ${l(m,`/tasks/`)}
    ${d?`<p class="notice ok">${e(d)}</p>`:``}
    <h2>مهامي</h2>
    <div class="manage-list">${T.join(``)||`<p class="empty">ما عندك مهام حالياً.</p>`}</div>
    <h2 style="margin-top:2rem">المتاحة في لجنتي</h2>
    <div class="manage-list">${S.map(t=>`<div class="card manage-item"><div class="card-body">
        <div class="row-between"><strong>${e(t.title)}</strong>${s(t.status)}</div>
        ${t.description?`<p class="muted">${e(t.description)}</p>`:``}
        <div><button class="btn btn-primary" data-accept="${t.id}">قبول المهمة</button></div></div></div>`).join(``)||`<p class="empty">ما فيه مهام مفتوحة.</p>`}</div>
    ${g?`
      <h2 style="margin-top:2rem">نشر مهمة</h2>
      <form class="form card" style="padding:1.2rem" id="publish">
        <label>العنوان<input name="title" required minlength="3" maxlength="140"></label>
        <label>الوصف<textarea name="description" maxlength="4000"></textarea></label>
        <label>الموعد (اختياري)<input name="due" type="datetime-local"></label>
        ${m.get(`tasks.publish`)===`all`?`<label>اللجنة<select name="committee">${(y??[]).map(t=>`<option value="${t.id}" ${t.id===h.committee_id?`selected`:``}>${e(t.name_ar)}</option>`).join(``)}</select></label>`:`<input type="hidden" name="committee" value="${h.committee_id}">`}
        <label class="check-row"><input type="checkbox" name="draft"> حفظ كمسودة (ما تظهر للأعضاء)</label>
        <button class="btn btn-primary">نشر</button>
      </form>
      <h2 style="margin-top:2rem">مهام نشرتها</h2>
      <div class="manage-list">${C.map(t=>`<div class="card manage-item"><div class="card-body"><div class="row-between"><strong>${e(t.title)}</strong>${s(t.status)}</div></div></div>`).join(``)||`<p class="empty">لا يوجد.</p>`}</div>`:``}
    <p id="err" class="notice err" hidden></p>`;let E=e=>{let t=u.querySelector(`#err`);t.hidden=!1,t.textContent=e,t.scrollIntoView({block:`center`})};u.querySelectorAll(`[data-accept]`).forEach(e=>e.addEventListener(`click`,async()=>{let{error:n}=await t.rpc(`task_accept`,{p_task:Number(e.dataset.accept)});if(n)return E(i(n));d=`قبلت المهمة، وصارت في «مهامي».`,f()})),u.querySelectorAll(`.submit-form`).forEach(e=>e.addEventListener(`submit`,async n=>{n.preventDefault();let a=e.querySelector(`button`);a.disabled=!0;try{let n=await r(e,p,`task-${e.dataset.task}`,!1),{error:a}=await t.rpc(`task_submit`,{p_task:Number(e.dataset.task),p_note:e.elements.namedItem(`note`).value,p_attachment:n});if(a)throw Error(i(a));d=`تم التسليم، وانرسل للقائد للمراجعة.`,f()}catch(e){a.disabled=!1,E(e.message)}})),u.querySelector(`#publish`)?.addEventListener(`submit`,async e=>{e.preventDefault();let n=e.target,r=new FormData(n),a=String(r.get(`due`)??``),{error:o}=await t.rpc(`task_publish`,{p_committee:Number(r.get(`committee`)),p_title:String(r.get(`title`)),p_description:String(r.get(`description`)??``),p_due:a?new Date(a).toISOString():null,p_assignee:null,p_draft:r.get(`draft`)===`on`});if(o)return E(i(o));d=`انتشرت المهمة لأعضاء اللجنة.`,f()})}f().catch(()=>{});