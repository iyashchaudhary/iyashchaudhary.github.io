(()=>{
  'use strict';
  const categories=['AI Automation','Business Consulting','Finance & Valuation','Entrepreneurship'];
  const escHtml=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const safeUrl=value=>{try{const url=new URL(String(value||''),location.href);return ['http:','https:'].includes(url.protocol)?url.href:'';}catch(_){return ''}};
  const tabs=document.getElementById('project-tabs'),grid=document.getElementById('project-grid');
  if(!tabs||!grid)return;
  let active='All';
  function render(){
    const projects=Array.isArray(window.PORTFOLIO_PROJECTS)?window.PORTFOLIO_PROJECTS:[];
    const visible=active==='All'?projects:projects.filter(item=>item.category===active);
    tabs.innerHTML=['All',...categories].map((category,index)=>`<button type="button" class="project-tab${active===category?' is-active':''}" role="tab" aria-selected="${active===category}" id="project-tab-${index}" data-project-category="${escHtml(category)}">${escHtml(category)}</button>`).join('');
    tabs.querySelectorAll('[data-project-category]').forEach(button=>button.addEventListener('click',()=>{active=button.dataset.projectCategory;render()}));
    if(!visible.length){grid.innerHTML='<p class="project-empty">No project entries in this category yet.</p>';return;}
    grid.innerHTML=visible.map((project,index)=>{
      const tools=Array.isArray(project.tools)?project.tools:[];
      const evidence=safeUrl(project.evidence);
      const fields=[['Business Problem',project.problem],['Proposed Solution',project.solution],['Implementation',project.implementation],['Results / Current Status',project.results||project.status]];
      return `<details class="project-card" style="--project-index:${index}"><summary class="project-card-summary"><span class="project-card-category">${escHtml(project.category||'Project')}</span><span class="project-card-status">${escHtml(project.status||'Status not provided')}</span><h3>${escHtml(project.title||'Untitled project')}</h3><span class="project-card-open" aria-hidden="true">+</span><span class="project-card-teaser">${escHtml(project.solution||project.problem||'Open for case details')}</span></summary><div class="project-case-body">${fields.map(([label,value])=>`<section class="project-case-field"><h4>${escHtml(label)}</h4><p>${escHtml(value||'Not provided yet.')}</p></section>`).join('')}<section class="project-case-field"><h4>Tools Used</h4>${tools.length?`<div class="project-tool-tags">${tools.map(tool=>`<span>${escHtml(tool)}</span>`).join('')}</div>`:'<p>Not provided yet.</p>'}</section><section class="project-case-field"><h4>Demo or Supporting Evidence</h4>${evidence?`<a class="project-evidence-link" href="${escHtml(evidence)}" target="_blank" rel="noopener noreferrer">Open supporting evidence ↗</a>`:'<p>No public demo or supporting evidence attached yet.</p>'}</section></div></details>`;
    }).join('');
  }
  render();
  const resumeLinks=document.querySelectorAll('[data-resume-cta]');
  let notice;
  function showResumeFallback(){
    if(!notice){notice=document.createElement('div');notice.className='resume-notice';notice.setAttribute('role','status');notice.setAttribute('aria-live','polite');document.body.appendChild(notice);}
    notice.textContent='Resume PDF is not configured yet. Yash can add the current link in Admin → Projects & Resume.';
    notice.classList.add('is-visible');clearTimeout(showResumeFallback.timer);showResumeFallback.timer=setTimeout(()=>notice?.classList.remove('is-visible'),5200);
  }
  function configureResume(){
    const url=safeUrl(window.RESUME_URL);
    resumeLinks.forEach(link=>{
      link.href=url||'#resume-not-configured';
      if(url){link.target='_blank';link.rel='noopener noreferrer';link.removeAttribute('aria-disabled');link.title='Open Yash Chaudhary’s resume';}
      else{link.removeAttribute('target');link.removeAttribute('rel');link.setAttribute('aria-disabled','true');link.title='Resume link not configured yet';}
    });
  }
  resumeLinks.forEach(link=>link.addEventListener('click',event=>{if(!safeUrl(window.RESUME_URL)){event.preventDefault();showResumeFallback();}}));
  configureResume();
})();
