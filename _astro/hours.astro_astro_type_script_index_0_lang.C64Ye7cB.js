import{r as e}from"./api.ROt_ILrx.js";import{n as t}from"./member.fREr63HF.js";import{a as n,c as r,i,l as a,n as o,o as s,r as c,s as l,t as u}from"./work.B628DVde.js";var d=3600,f=document.getElementById(`page`),p=``;async function m(){let{uid:h,perms:g}=await r(),_=g.has(`hours.log`),[{data:v},{data:y}]=await Promise.all([t.rpc(`member_hours`,{p_member:null}),t.from(`hour_logs`).select(`*`).eq(`member_id`,h).order(`work_date`,{ascending:!1})]),b=(v??[])[0]??{approved_minutes:0,pending_minutes:0,level:`new`},x=Math.max(0,d-b.approved_minutes),S=Math.min(100,Math.round(b.approved_minutes/d*100)),C=await Promise.all((y??[]).map(async t=>`<tr>
      <td>${n(t.work_date)}</td><td>${e(t.work_type)}</td><td>${s(t.minutes)} س</td><td>${c(t.status)}</td>
      <td>${await o(t.attachment)}</td>
      <td>${t.dispute_note?`<span class="muted">اعترضت: ${e(t.dispute_note)}</span>`:`<button class="btn btn-outline small-btn" data-dispute="${t.id}">اعتراض</button>`}</td></tr>`)),w=``,T=[];if(_){let[{data:r},{data:i},{data:a},{data:o}]=await Promise.all([t.rpc(`member_directory`),t.from(`hour_logs`).select(`*`).eq(`logged_by`,h).order(`created_at`,{ascending:!1}).limit(50),t.from(`committees`).select(`id, name_ar`),t.from(`members`).select(`hr_committee_id`).eq(`id`,h).maybeSingle()]),l=(r??[]).filter(e=>e.id!==h),d=o?.hr_committee_id??null;T=d?l.filter(e=>e.committee_id===d):l;let f=new Map((a??[]).map(e=>[e.id,e.name_ar])),p=new Map(l.map(e=>[e.id,e.full_name])),m=new Date().toLocaleDateString(`en-CA`,{timeZone:`Asia/Riyadh`});w=`
      <h2 style="margin-top:2rem" id="log-title">تسجيل الساعات</h2>
      ${d?`<p class="muted">أنت مسؤول عن ${e(f.get(d)??``)}.</p>`:``}
      <form class="form card" style="padding:1.2rem" id="log">
        <label>العضو<select name="member" required><option value="">اختر</option>
          ${T.map(t=>`<option value="${t.id}">${e(t.full_name)} · ${e(f.get(t.committee_id)??``)}</option>`).join(``)}</select></label>
        <label>المهمة<input name="work_type" required minlength="2" maxlength="80" placeholder="مثلاً: تصوير فعالية اليوم الوطني"></label>
        <label>التاريخ<input name="date" type="date" required max="${m}" value="${m}"></label>
        <label>المدة
          <span class="row-inline"><input name="h" type="number" min="0" max="8" value="1" aria-label="ساعات"> ساعة
          <select name="m" aria-label="دقائق"><option value="0">٠</option><option value="15">١٥</option><option value="30">٣٠</option><option value="45">٤٥</option></select> دقيقة</span></label>
        ${u(`مرفق (اختياري)`)}
        <button class="btn btn-primary">سجّل وأرسل لقائد الموارد</button>
      </form>
      <h2 style="margin-top:2rem">سجّلتها أنا</h2>
      <div style="overflow-x:auto"><table class="me-table"><thead><tr><th>العضو</th><th>المهمة</th><th>المدة</th><th>الحالة</th><th></th></tr></thead><tbody>
      ${(i??[]).map(t=>`<tr><td>${e(p.get(t.member_id)??``)}</td><td>${e(t.work_type)} · ${n(t.work_date)}</td><td>${s(t.minutes)} س</td>
        <td>${c(t.status)}${t.review_note?`<div class="review-note">${e(t.review_note)}</div>`:``}${t.dispute_note?`<div class="review-note">اعتراض العضو: ${e(t.dispute_note)}</div>`:``}</td>
        <td>${t.status===`changes_requested`?`<button class="btn btn-outline small-btn" data-fix="${t.id}" data-min="${t.minutes}" data-type="${e(t.work_type)}">تصحيح</button>`:``}</td></tr>`).join(``)||`<tr><td colspan="5" class="muted">لا يوجد.</td></tr>`}</tbody></table></div>`}f.innerHTML=`
    <h1>الساعات</h1>
    ${a(g,`/hours/`)}
    ${p?`<p class="notice ok">${e(p)}</p>`:``}
    <div class="stats">
      <div class="stat"><strong>${s(b.approved_minutes)}</strong><span>ساعاتي المعتمدة</span></div>
      <div class="stat"><strong>${s(b.pending_minutes)}</strong><span>بانتظار الاعتماد</span></div>
    </div>
    <div class="card cert-goal"><div class="card-body">
      <strong>🏅 شهادة الشكر عند ٦٠ ساعة معتمدة</strong>
      <div class="tri-progress" style="--p:${S}" role="progressbar" aria-valuemin="0" aria-valuemax="60" aria-valuenow="${Math.floor(b.approved_minutes/60)}" aria-label="التقدم للشهادة"><span style="width:${S}%"></span></div>
      <span>${x?`باقي لك <b>${s(x)}</b> ساعة وتاخذ شهادة الشكر.`:`وصلت ٦٠ ساعة 🎉 إدارة النادي تجهّز شهادة الشكر حقتك.`}</span>
    </div></div>
    <p class="muted">الساعات تسجّلها لجنة الموارد، وتنحسب بعد اعتماد قائد الموارد. وتقدر تعترض على أي تسجيل باسمك.</p>
    <h2>ساعاتي</h2>
    <div style="overflow-x:auto"><table class="me-table"><thead><tr><th>التاريخ</th><th>العمل</th><th>المدة</th><th>الحالة</th><th>المرفق</th><th></th></tr></thead>
      <tbody>${C.join(``)||`<tr><td colspan="6" class="muted">ما فيه ساعات مسجّلة.</td></tr>`}</tbody></table></div>
    ${w}
    <p id="err" class="notice err" hidden></p>`,location.hash===`#log-title`&&!p&&f.querySelector(`#log-title`)?.scrollIntoView({block:`start`});let E=e=>{let t=f.querySelector(`#err`);t.hidden=!1,t.textContent=e,t.scrollIntoView({block:`center`})};f.querySelectorAll(`[data-dispute]`).forEach(e=>e.addEventListener(`click`,async()=>{let n=prompt(`وش اعتراضك على هذا التسجيل؟`);if(!n?.trim())return;let{error:r}=await t.rpc(`hours_dispute`,{p_log:Number(e.dataset.dispute),p_note:n});if(r)return E(i(r));p=`وصل اعتراضك لعضو الموارد.`,m()})),f.querySelectorAll(`[data-fix]`).forEach(e=>e.addEventListener(`click`,async()=>{let n=prompt(`المدة الصحيحة بالدقائق (مضاعفات ١٥):`,e.dataset.min);if(!n)return;let{error:r}=await t.rpc(`hours_correct`,{p_log:Number(e.dataset.fix),p_minutes:Number(n),p_work_type:e.dataset.type,p_attachment:null});if(r)return E(i(r));p=`انصحح التسجيل ورجع للقائد.`,m()})),f.querySelector(`#log`)?.addEventListener(`submit`,async e=>{e.preventDefault();let n=e.target,r=new FormData(n),a=String(r.get(`member`)),o=Number(r.get(`h`))*60+Number(r.get(`m`)),s=n.querySelector(`button[class*=btn-primary]`);s.disabled=!0;try{if(!a)throw Error(`اختر العضو.`);if(o<15)throw Error(`المدة لازم تكون ١٥ دقيقة على الأقل.`);let e=await l(n,a,`hours`,!1),{error:s}=await t.rpc(`hours_log`,{p_member:a,p_task:null,p_work_type:String(r.get(`work_type`)),p_work_date:String(r.get(`date`)),p_minutes:o,p_attachment:e});if(s)throw Error(i(s));p=`انسجّلت الساعات وانرسلت لقائد الموارد ونائبه.`,m()}catch(e){s.disabled=!1,E(e.message)}})}m().catch(()=>{});