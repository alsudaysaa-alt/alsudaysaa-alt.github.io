import{r as e}from"./api.CiBy7819.js";import{n as t}from"./member.fREr63HF.js";import{a as n,c as r,i,l as a,n as o,t as s,u as c}from"./work.B-7vBUAs.js";import{t as l}from"./dialog.CurN2mjt.js";var u=document.getElementById(`page`),d=``;async function f(){let{uid:p,perms:m,me:h}=await a(),[{data:g},{data:_}]=await Promise.all([t.from(`committee_files`).select(`*`).order(`created_at`,{ascending:!1}),t.from(`members`).select(`id, full_name`)]),v=new Map((_??[]).map(e=>[e.id,e.full_name])),y=e=>e.uploaded_by===p||m.has(`tasks.publish`),b=await Promise.all((g??[]).map(async t=>`<div class="card manage-item"><div class="card-body row-between">
      <span><strong>${e(t.title)}</strong><br><span class="muted">${e(v.get(t.uploaded_by)??``)} · ${n(t.created_at)}</span></span>
      <span>${await o(t.attachment)} ${y(t)?`<button class="btn btn-outline small-btn" data-del="${t.id}">حذف</button>`:``}</span>
    </div></div>`));u.innerHTML=`
    <h1>ملفات اللجنة</h1>
    ${c(m,`/files/`)}
    ${d?`<p class="notice ok">${e(d)}</p>`:``}
    <p class="muted">مكان مشترك لملفات لجنتك. كل ملف ينحفظ هنا، وينتسخ تلقائياً لمجلد اللجنة في Google Drive حق النادي.</p>
    <form class="form card" style="padding:1.2rem" id="add">
      <label>اسم الملف<input name="title" required minlength="2" maxlength="140" placeholder="مثل: دليل التصوير"></label>
      ${s(`الملف أو الرابط`)}
      <button class="btn btn-primary">إيداع الملف</button>
    </form>
    <h2 style="margin-top:1.5rem">الملفات</h2>
    <div class="manage-list">${b.join(``)||`<p class="empty">ما فيه ملفات للحين.</p>`}</div>
    <p id="err" class="notice err" hidden></p>`;let x=e=>{let t=u.querySelector(`#err`);t.hidden=!1,t.textContent=e,t.scrollIntoView({block:`center`})};u.querySelector(`#add`).addEventListener(`submit`,async e=>{e.preventDefault();let n=e.target,a=n.querySelector(`button.btn-primary`);a.disabled=!0;try{let e=await r(n,p,`committee`,!0),{error:a}=await t.from(`committee_files`).insert({committee_id:h.committee_id,title:String(new FormData(n).get(`title`)).trim(),attachment:e});if(a)throw Error(i(a));d=`انحفظ الملف، وبيظهر في Google Drive خلال ١٠ دقائق.`,f()}catch(e){a.disabled=!1,x(e.message)}}),u.querySelectorAll(`[data-del]`).forEach(e=>e.addEventListener(`click`,async()=>{if(!await l(`حذف الملف من القائمة؟ نسخته في Drive تبقى.`))return;let{error:n}=await t.from(`committee_files`).delete().eq(`id`,Number(e.dataset.del));if(n)return x(i(n));d=`انحذف.`,f()}))}f().catch(()=>{});