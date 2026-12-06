import{r as e}from"./api.CiBy7819.js";import{n as t}from"./member.fREr63HF.js";import{a as n,i as r,l as i,n as a,o,r as s,s as c}from"./work.B-7vBUAs.js";import{n as l,t as u}from"./dialog.CurN2mjt.js";var d=3600,f={member:`عضو`,hr_member:`عضو الموارد`,leader:`قائد`,vice_leader:`نائب القائد`,president:`الرئيس`,vice_president:`نائب الرئيس`},p=e=>e.toLocaleString(`ar-SA`),m=document.getElementById(`page`),h=``;async function g(){let{uid:_,me:v}=await i(),y=new Date().toLocaleDateString(`en-CA`,{timeZone:`Asia/Riyadh`}),b=new Date(Date.parse(y+`T12:00:00Z`)-5184e6).toISOString().slice(0,10),[{data:x},{data:S},{data:C},{data:w}]=await Promise.all([t.rpc(`member_hours`,{p_member:null}),t.from(`hour_logs`).select(`*`).eq(`member_id`,_).order(`work_date`,{ascending:!1}).order(`id`,{ascending:!1}),t.from(`members`).select(`hr_committee_id, committees!committee_id(slug)`).eq(`id`,_).maybeSingle(),t.from(`committees`).select(`id, name_ar`)]),T=C?.committees?.slug,E=C?.hr_committee_id??null,D=T===`hr`&&[`leader`,`vice_leader`].includes(v.role_key),O=T===`hr`&&v.role_key===`hr_member`,k=D||O,A=(x??[])[0]??{approved_minutes:0,pending_minutes:0},j=Math.max(0,d-A.approved_minutes),M=Math.min(100,Math.round(A.approved_minutes/d*100)),N=S??[],P=await Promise.all(N.map(async t=>{let r=t.logged_by===_,i=r&&t.status===`pending`?`<button class="btn btn-outline small-btn" data-withdraw="${t.id}">إلغاء</button>`:r&&t.status===`changes_requested`?`<button class="btn btn-outline small-btn" data-fix="${t.id}" data-min="${t.minutes}" data-type="${e(t.work_type)}">تصحيح</button>`:!r&&!t.dispute_note?`<button class="btn btn-outline small-btn" data-dispute="${t.id}">اعتراض</button>`:``;return`<tr class="${t.status===`rejected`?`row-faded`:``}">
      <td>${n(t.work_date)}</td><td>${e(t.work_type)}${r?``:` <span class="muted small">(سجّلتها الموارد)</span>`}${t.attachment?` · ${await a(t.attachment)}`:``}</td>
      <td>${o(t.minutes)} س</td>
      <td>${s(t.status)}${t.review_note?`<div class="review-note">${e(t.review_note)}</div>`:``}${t.dispute_note?`<div class="review-note">اعتراضك: ${e(t.dispute_note)}</div>`:``}</td>
      <td>${i}</td></tr>`})),F=``,I=[];if(k){let{data:r}=await t.rpc(`hours_review_queue`);I=r??[];let i=D?`كل اللجان`:E?`لجنة ${(w??[]).find(e=>e.id===E)?.name_ar?.replace(/^لجنة\s*/,``)??``}`:`كل اللجان`;F=`<section class="card hours-card" id="review"><div class="card-body">
      <h2 class="me-h">قبول ساعات ${e(i)} <span class="pill">${p(I.length)}</span></h2>
      <p class="muted small">${D?`بصفتك قائد الموارد تقدر تقبل أو ترفض ساعات أي أحد في النادي.`:`أنت المسؤول عن قبول أو رفض ساعات هذي اللجنة.`} ما تقدر تقرر على ساعاتك أنت.</p>
      ${I.length?`<div class="hours-queue">${(await Promise.all(I.map(async t=>`<div class="queue-item" data-row="${t.log_id}">
          <div class="queue-who"><strong>${e(t.full_name)}</strong> <span class="muted small">${e(f[t.role_key]??``)}${t.committee?` · `+e(t.committee):``}</span></div>
          <div class="queue-what">${e(t.work_type)}${t.attachment?` · ${await a(t.attachment)}`:``}</div>
          <div class="queue-when muted small">${n(t.work_date)} — <b>${c(t.minutes)}</b></div>
          <div class="queue-act"><button class="btn s-ok-btn small-btn" data-ok="${t.log_id}">قبول</button><button class="btn s-bad-btn small-btn" data-no="${t.log_id}">رفض</button></div>
        </div>`))).join(``)}</div>`:`<p class="empty">ما فيه ساعات تنتظرك. 👌</p>`}
    </div></section>`}m.removeAttribute(`aria-busy`),m.innerHTML=`
    <h1>ساعاتي</h1>
    ${h?`<p class="notice ok" role="status">${e(h)}</p>`:``}
    <div class="hours-layout">
      <section class="card hours-card"><div class="card-body">
        <div class="stats">
          <div class="stat"><strong>${o(A.approved_minutes)}</strong><span>ساعاتي المعتمدة</span></div>
          <div class="stat"><strong>${o(A.pending_minutes)}</strong><span>بانتظار القبول</span></div>
        </div>
        <strong>🏅 شهادة الشكر عند ٦٠ ساعة معتمدة</strong>
        <div class="tri-progress" role="progressbar" aria-valuemin="0" aria-valuemax="60" aria-valuenow="${Math.floor(A.approved_minutes/60)}" aria-label="التقدم للشهادة"><span style="width:${M}%"></span></div>
        <span>${j?`باقي لك <b>${o(j)}</b> ساعة وتاخذ شهادة الشكر.`:`وصلت ٦٠ ساعة 🎉 إدارة النادي تجهّز شهادة الشكر حقتك.`}</span>
      </div></section>

      <section class="card hours-card" id="log"><div class="card-body">
        <h2 class="me-h">تسجيل ساعاتي</h2>
        <form class="form hours-form" id="log-form">
          <label>المهمة<input name="work_type" required minlength="2" maxlength="80" placeholder="مثلاً: تصميم بوستر فعالية سلاف"></label>
          <div class="row-inline">
            <label>التاريخ<input name="date" type="date" required min="${b}" max="${y}" value="${y}"></label>
            <label>المدة<span class="row-inline"><input name="h" type="number" min="0" max="8" value="1" aria-label="ساعات" style="width:5rem"> ساعة
              <select name="m" aria-label="دقائق"><option value="0">٠</option><option value="15">١٥</option><option value="30">٣٠</option><option value="45">٤٥</option></select> دقيقة</span></label>
          </div>
          <button class="btn btn-primary">أرسل للقبول</button>
        </form>
        <p class="muted small">تروح للجنة الموارد، ويوصلك إشعار بالقرار.</p>
      </div></section>

      ${F}

      <section class="card hours-card hours-wide"><div class="card-body">
        <h2 class="me-h">سجل ساعاتي <span class="pill">${p(N.length)}</span></h2>
        <div style="overflow-x:auto"><table class="me-table"><thead><tr><th>التاريخ</th><th>المهمة</th><th>المدة</th><th>الحالة</th><th></th></tr></thead>
          <tbody>${P.join(``)||`<tr><td colspan="5" class="muted">ما سجّلت ساعات للحين.</td></tr>`}</tbody></table></div>
      </div></section>
    </div>
    <p id="err" class="notice err" hidden></p>`,(location.hash===`#review`||location.hash===`#log`)&&m.querySelector(location.hash)?.scrollIntoView({block:`start`});let L=e=>{let t=m.querySelector(`#err`);t.hidden=!1,t.textContent=e,t.scrollIntoView({block:`center`})};m.querySelector(`#log-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();let n=e.target,i=new FormData(n),a=Number(i.get(`h`))*60+Number(i.get(`m`));if(a<15)return L(`المدة لازم تكون ١٥ دقيقة على الأقل.`);if(a>480)return L(`أكثر شي ٨ ساعات في التسجيل الواحد.`);let o=n.querySelector(`button`);o.disabled=!0;let{error:s}=await t.rpc(`hours_self_log`,{p_work_type:String(i.get(`work_type`)).trim(),p_work_date:String(i.get(`date`)),p_minutes:a});if(o.disabled=!1,s)return L(r(s));h=`انرسلت ${c(a)} للقبول ✓`,g()});let R=async(e,n)=>{let i=null;if(n===`rejected`&&(i=await l(`سبب الرفض (يوصل للعضو):`),!i?.trim()))return;let{error:a}=await t.rpc(`hours_review`,{p_log:e,p_decision:n,p_note:i});if(a)return L(r(a));let o=I.find(t=>t.log_id===e);h=n===`approved`?`قبلت ${c(o?.minutes??0)} لـ ${o?.full_name??``} ✓`:`رفضت تسجيل ${o?.full_name??``}.`,g()};m.querySelectorAll(`[data-ok]`).forEach(e=>e.addEventListener(`click`,()=>{e.disabled=!0,R(Number(e.dataset.ok),`approved`)})),m.querySelectorAll(`[data-no]`).forEach(e=>e.addEventListener(`click`,()=>R(Number(e.dataset.no),`rejected`))),m.querySelectorAll(`[data-withdraw]`).forEach(e=>e.addEventListener(`click`,async()=>{if(!await u(`تلغي هذا التسجيل؟`))return;let{error:n}=await t.rpc(`hours_withdraw`,{p_log:Number(e.dataset.withdraw)});if(n)return L(r(n));h=`انلغى التسجيل.`,g()})),m.querySelectorAll(`[data-fix]`).forEach(e=>e.addEventListener(`click`,async()=>{let n=await l(`المدة الصحيحة بالدقائق (مضاعفات ١٥):`,e.dataset.min??``,``,`number`);if(!n)return;let{error:i}=await t.rpc(`hours_correct`,{p_log:Number(e.dataset.fix),p_minutes:Number(n),p_work_type:e.dataset.type,p_attachment:null});if(i)return L(r(i));h=`انصحح التسجيل ورجع للقبول.`,g()})),m.querySelectorAll(`[data-dispute]`).forEach(e=>e.addEventListener(`click`,async()=>{let n=await l(`وش اعتراضك على هذا التسجيل؟`);if(!n?.trim())return;let{error:i}=await t.rpc(`hours_dispute`,{p_log:Number(e.dataset.dispute),p_note:n});if(i)return L(r(i));h=`وصل اعتراضك لعضو الموارد.`,g()}))}g().catch(()=>{m.removeAttribute(`aria-busy`),m.innerHTML=`<p class="notice err">ما قدرنا نحمّل صفحة الساعات. تأكد من الإنترنت وحدّث الصفحة.</p>`});