(() => {
  'use strict';
  const folios=[
    {id:'voice',num:'FOLIO I',title:'Voice Over & Audio Reels',icon:'◖'},
    {id:'tech',num:'FOLIO II',title:'AI Automation & Tech',icon:'⌘'},
    {id:'finance',num:'FOLIO III',title:'Finance & Valuation',icon:'$',},
    {id:'strategy',num:'FOLIO IV',title:'Strategy & Consulting',icon:'◇'}
  ];
  const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const safeUrl=value=>{const raw=String(value||'').trim();if(!raw)return '';try{const u=new URL(raw,location.href);return ['http:','https:'].includes(u.protocol)?u.href:'';}catch(_){return ''}};
  const demos=()=>Array.isArray(window.voiceDemos)?window.voiceDemos.slice().sort((a,b)=>(+a.order||0)-(+b.order||0)):[];
  const builds=()=>Array.isArray(window.AUTOMATION_PROJECTS)?window.AUTOMATION_PROJECTS:[];
  function records(id){
    if(id==='voice')return demos().map((d,i)=>({id:d.id||'voice-'+i,title:d.title,type:'Voice Demo',status:'Active',date:'Voice Studio',summary:d.description,issuer:d.category,skills:String(d.language||'').split(/[,|]/).map(x=>x.trim()).filter(Boolean),featured:!!d.isFeatured,action:'#/voice',actionText:'Open Voice Studio →'}));
    if(id==='tech')return builds().map((p,i)=>({id:p.id||'automation-'+i,title:p.title,type:/starter blueprint/i.test(p.status||'')?'Automation Blueprint':'Live Build',status:'In Progress',date:p.status||'Automation Lab',summary:p.problem||p.process,issuer:p.category||'AI Automation',outcome:p.output,skills:p.tools||[],featured:false,action:'#/automation',actionText:'Launch Automation Lab →'}));
    const list=window.CREDENTIALS_DATA?.[id];return Array.isArray(list)?list.map((c,i)=>({id:c.id||id+'-'+i,title:c.title,type:c.type||'Academic',status:c.status||'Active',date:c.date||'',summary:c.summary||c.desc,issuer:c.issuer||'',outcome:c.outcome||'',skills:c.skills||[],image:c.image||c.certImg||'',alt:c.alt||c.certAlt||c.title,verify:c.verifyUrl||'',featured:!!c.featured,action:c.verifyUrl||'',actionText:c.actionText||'Verify Credential ↗'})):[];
  }
  const summaryFor=id=>id==='voice'?`${demos().length} voice demos · ${[...new Set(demos().flatMap(d=>String(d.language||'').split(/[,|]/).map(x=>x.trim()).filter(Boolean)))].join(' · ')||'Languages updated with each demo'}`:id==='tech'?`${builds().length} automation blueprints · Project records update from the live portfolio data`:`${records(id).filter(x=>x.status==='Active').length} Active · Evidence and current status`;
  function render(){
    const root=document.getElementById('credentials-container');if(!root||!window.CREDENTIALS_DATA)return false;
    const prior=document.querySelector('.proof-lightbox');prior?.remove();
    root.classList.add('proof-vault');
    root.innerHTML=folios.map(f=>{
      const items=records(f.id).sort((a,b)=>Number(b.featured)-Number(a.featured)||(Number(a.order)||999)-(Number(b.order)||999));
      const countLabel=f.id==='voice'?`${items.length} ${items.length===1?'Demo':'Demos'}`:f.id==='tech'?`${items.length} ${items.length===1?'Blueprint':'Blueprints'}`:`${items.length} ${items.length===1?'Item':'Items'}`;
      const types=[...new Set(items.map(x=>x.type).filter(Boolean))];
      return `<section class="proof-folio" data-folio="${f.id}"><button class="proof-folder" type="button" aria-expanded="${f.id==='finance'?'true':'false'}"><span class="proof-folder-main"><span class="proof-folder-icon" aria-hidden="true">${f.icon}</span><span class="proof-folder-title"><small>${f.num}</small><strong>${f.title}</strong></span></span><span class="proof-folder-meta"><span class="proof-count">${countLabel}</span><span class="proof-chevron" aria-hidden="true">⌄</span></span></button><div class="proof-panel ${f.id==='finance'?'is-open':''}"><div class="proof-panel-inner"><div class="proof-panel-content"><div class="proof-summary"><p>${esc(summaryFor(f.id))}</p>${f.id==='voice'?'<a href="#/voice">Open Voice Studio →</a>':f.id==='tech'?'<a href="#/automation">Launch Automation Lab →</a>':''}</div><div class="proof-filters"><button class="proof-filter" type="button" data-filter="All" aria-pressed="true">All</button>${types.map(t=>`<button class="proof-filter" type="button" data-filter="${esc(t)}" aria-pressed="false">${esc(t)}</button>`).join('')}</div><div class="proof-grid">${items.length?items.map(card).join(''):'<div class="proof-empty">No proof items have been added to this folio yet.</div>'}</div></div></div></div></section>`;
    }).join('');
    root.querySelectorAll('.proof-folder').forEach(btn=>btn.addEventListener('click',()=>{const panel=btn.nextElementSibling,open=btn.getAttribute('aria-expanded')!=='true';btn.setAttribute('aria-expanded',String(open));panel.classList.toggle('is-open',open);}));
    root.querySelectorAll('.proof-filter').forEach(btn=>btn.addEventListener('click',()=>{const folio=btn.closest('.proof-folio');folio.querySelectorAll('.proof-filter').forEach(x=>x.setAttribute('aria-pressed',String(x===btn)));const f=btn.dataset.filter;folio.querySelectorAll('.proof-card').forEach(c=>c.hidden=f!=='All'&&c.dataset.type!==f);}));
    root.querySelectorAll('[data-proof-image]').forEach(btn=>btn.addEventListener('click',()=>openLightbox(btn.dataset.proofImage,btn.dataset.caption)));
    return true;
  }
  function card(x){const image=safeUrl(x.image);const link=safeUrl(x.action);return `<article class="proof-card${x.featured?' is-featured':''}" data-type="${esc(x.type||'Other')}">${image?`<button class="proof-thumb" type="button" data-proof-image="${esc(image)}" data-caption="${esc(x.alt||x.title)}" aria-label="Zoom ${esc(x.title)}"><img src="${esc(image)}" alt="${esc(x.alt||x.title)}" loading="lazy" decoding="async"></button>`:''}<div class="proof-badges"><span class="proof-type">${esc(x.type||'PROOF')}</span><span class="proof-status">${esc(x.status||'Active')}</span>${x.date?`<span class="proof-date">${esc(x.date)}</span>`:''}</div><h4>${esc(x.title||'Untitled proof')}</h4>${x.issuer?`<p class="proof-issuer">${esc(x.issuer)}</p>`:''}${x.summary?`<p class="proof-summary-text">${esc(x.summary)}</p>`:''}${x.outcome?`<p class="proof-outcome"><b>Outcome:</b> ${esc(x.outcome)}</p>`:''}${x.skills?.length?`<div class="proof-tags">${x.skills.map(s=>`<span>${esc(s)}</span>`).join('')}</div>`:''}${link?`<a class="proof-action" href="${esc(link)}" ${link.startsWith('http')?'target="_blank" rel="noopener noreferrer"':''}>${esc(x.actionText||'View proof ↗')}</a>`:''}</article>`;}
  function openLightbox(src,caption){let box=document.querySelector('.proof-lightbox');if(!box){box=document.createElement('div');box.className='proof-lightbox';box.innerHTML='<figure><button type="button" class="proof-lightbox-close" aria-label="Close image viewer">×</button><img alt=""><figcaption></figcaption></figure>';document.body.appendChild(box);box.addEventListener('click',e=>{if(e.target===box||e.target.closest('.proof-lightbox-close'))closeLightbox();});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox();});}box.querySelector('img').src=src;box.querySelector('figcaption').textContent=caption||'';requestAnimationFrame(()=>box.classList.add('is-open'));}
  function closeLightbox(){document.querySelector('.proof-lightbox')?.classList.remove('is-open');}
  let tries=0;const timer=setInterval(()=>{tries++;if(render()||tries>40)clearInterval(timer);},250);document.addEventListener('DOMContentLoaded',render,{once:true});
})();
