import{r as e}from"./api.ROt_ILrx.js";import{n as t}from"./member.fREr63HF.js";import{a as n,c as r,i,l as a,n as o,s,t as c}from"./work.B628DVde.js";var l=document.getElementById(`page`),u=``;async function d(){let{uid:f,perms:p,me:m}=await r(),[{data:h},{data:g}]=await Promise.all([t.from(`committee_files`).select(`*`).order(`created_at`,{ascending:!1}),t.from(`members`).select(`id, full_name`)]),_=new Map((g??[]).map(e=>[e.id,e.full_name])),v=e=>e.uploaded_by===f||p.has(`tasks.publish`),y=await Promise.all((h??[]).map(async t=>`<div class="card manage-item"><div class="card-body row-between">
      <span><strong>${e(t.title)}</strong><br><span class="muted">${e(_.get(t.uploaded_by)??``)} · ${n(t.created_at)}</span></span>
      <span>${await o(t.attachment)} ${v(t)?`<button class="btn btn-outline small-btn" data-del="${t.id}">حذف</button>`:``}</span>
    </div></div>`));l.innerHTML=`
    <h1>ملفات اللجنة</h1>
    ${a(p,`/files/`)}
    ${u?`<p class="notice ok">${e(u)}</p>`:``}
    <p class="muted">مكان مشترك لملفات لجنتك. كل ملف ينحفظ هنا، وينتسخ تلقائياً لمجلد اللجنة في Google Drive حق النادي.</p>
    <form class="form card" style="padding:1.2rem" id="add">
      <label>اسم الملف<input name="title" required minlength="2" maxlength="140" placeholder="مثل: دليل التصوير"></label>
      ${c(`الملف أو الرابط`)}
      <button class="btn btn-primary">إيداع الملف</button>
    </form>
    <h2 style="margin-top:1.5rem">الملفات</h2>
    <div class="manage-list">${y.join(``)||`<p class="empty">ما فيه ملفات للحين.</p>`}</div>
    <p id="err" class="notice err" hidden></p>`;let b=e=>{let t=l.querySelector(`#err`);t.hidden=!1,t.textContent=e,t.scrollIntoView({block:`center`})};l.querySelector(`#add`).addEventListener(`submit`,async e=>{e.preventDefault();let n=e.target,r=n.querySelector(`button.btn-primary`);r.disabled=!0;try{let e=await s(n,f,`committee`,!0),{error:r}=await t.from(`committee_files`).insert({committee_id:m.committee_id,title:String(new FormData(n).get(`title`)).trim(),attachment:e});if(r)throw Error(i(r));u=`انحفظ الملف، وبيظهر في Google Drive خلال ١٠ دقائق.`,d()}catch(e){r.disabled=!1,b(e.message)}}),l.querySelectorAll(`[data-del]`).forEach(e=>e.addEventListener(`click`,async()=>{if(!confirm(`حذف الملف من القائمة؟ نسخته في Drive تبقى.`))return;let{error:n}=await t.from(`committee_files`).delete().eq(`id`,Number(e.dataset.del));if(n)return b(i(n));u=`انحذف.`,d()}))}d().catch(()=>{});