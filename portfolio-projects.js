(()=>{
  'use strict';
  const categories=['AI Automation','Business Consulting','Finance & Valuation','Entrepreneurship'];
  const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const safeUrl=value=>{const raw=String(value||'').trim();if(!raw)return '';try{const url=new URL(raw,location.href);return ['http:','https:'].includes(url.protocol)?url.href:''}catch(_){return ''}};
  const isInternal=value=>String(value||'').trim().startsWith('#');
  const tabs=document.getElementById('project-tabs'),grid=document.getElementById('project-grid');
  if(!tabs||!grid)return;
  let active='All';
  function render(){
    const projects=Array.isArray(window.PORTFOLIO_PROJECTS)?window.PORTFOLIO_PROJECTS:[];
    const visible=active==='All'?projects:projects.filter(item=>item.category===active);
    tabs.innerHTML=['All',...categories].map((category,index)=>`<button type="button" class="project-tab${active===category?' is-active':''}" role="tab" aria-selected="${active===category}" id="project-tab-${index}" data-project-category="${esc(category)}">${esc(category)}</button>`).join('');
    tabs.querySelectorAll('[data-project-category]').forEach(button=>button.addEventListener('click',()=>{active=button.dataset.projectCategory;render()}));
    if(!visible.length){grid.innerHTML='<p class="project-empty">No project entries in this category yet.</p>';return;}
    grid.innerHTML=visible.map((project,index)=>{
      const tools=Array.isArray(project.tools)?project.tools:[];
      const status=String(project.status||'').trim();
      const statusKey=status.toLowerCase().replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'');
      const evidenceList=[project.evidence,...(Array.isArray(project.evidenceExtras)?project.evidenceExtras:[])].filter(Boolean).map(raw=>({raw,url:safeUrl(raw)})).filter(item=>item.url);
      const fields=[['Short Summary',project.summary],['Business Problem',project.problem],['Proposed Solution',project.solution],['Implementation',project.implementation],['Results / Status',project.results||status]];
      const evidence=evidenceList.length?evidenceList.map(({raw,url})=>{
        const internal=isInternal(raw);
        const label=String(raw).includes('#credentials')?'Open Credentials / Proof Vault':String(raw).includes('github.com')?'Open GitHub evidence':'Open live project';
        return `<a class="project-evidence-link" href="${esc(url)}"${internal?'':' target="_blank" rel="noopener noreferrer"'}>${esc(label)} ↗</a>`;
      }).join(' '):'';
      return `<details class="project-card" style="--project-index:${index}"><summary class="project-card-summary"><span class="project-card-category">${esc(project.category||'Project')}</span><span class="project-card-status" data-status="${esc(statusKey)}">${esc(status||'Status not provided')}</span><h3>${esc(project.title||'Untitled project')}</h3><span class="project-card-open" aria-hidden="true">+</span><span class="project-card-teaser">${esc(project.summary||'Open for case details')}</span></summary><div class="project-case-body">${fields.map(([label,value])=>`<section class="project-case-field"><h4>${esc(label)}</h4><p>${esc(value||'Not provided yet.')}</p></section>`).join('')}<section class="project-case-field"><h4>Tools Used</h4>${tools.length?`<div class="project-tool-tags">${tools.map(tool=>`<span>${esc(tool)}</span>`).join('')}</div>`:'<p>Not provided yet.</p>'}</section>${evidence?`<section class="project-case-field"><h4>Demo / Supporting Evidence</h4><div class="project-evidence-list">${evidence}</div></section>`:""}</div></details>`;
    }).join('');
  }
  render();
  const resumeLinks=[...document.querySelectorAll('[data-resume-cta]')];
  let notice;
  function showResumeFallback(){
    if(!notice){notice=document.createElement('div');notice.className='resume-notice';notice.setAttribute('role','status');notice.setAttribute('aria-live','polite');document.body.appendChild(notice);}
    notice.textContent='Resume coming soon. Please check back when the latest PDF is published.';
    notice.classList.add('is-visible');clearTimeout(showResumeFallback.timer);showResumeFallback.timer=setTimeout(()=>notice?.classList.remove('is-visible'),4400);
  }
  function configureResume(){
    const url=safeUrl(window.RESUME_URL);
    const hidden=window.RESUME_BUTTON_HIDDEN===true;
    resumeLinks.forEach(link=>{
      const label=link.querySelector('[data-resume-label]');
      if(label)label.textContent=url?(label.dataset.defaultLabel||'Resume'): 'Resume coming soon';
      link.hidden=hidden;link.style.display=hidden?'none':'';
      if(url){link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.removeAttribute('aria-disabled');link.title='Open Yash Chaudhary’s resume';}
      else{link.href='#resume-not-configured';link.removeAttribute('target');link.removeAttribute('rel');link.setAttribute('aria-disabled','true');link.title='Resume coming soon';}
    });
  }
  resumeLinks.forEach(link=>link.addEventListener('click',event=>{if(!safeUrl(window.RESUME_URL)){event.preventDefault();showResumeFallback();}}));
  configureResume();
})();
