(()=>{
  'use strict';
  const CATEGORIES=['AI Automation','Business Consulting','Finance & Valuation','Entrepreneurship'];
  const STATUSES=['Live','Completed','In Progress','Active'];
  const DRAFT_KEY='uy_projects_draft';
  let items=[];
  const byId=id=>document.getElementById(id);
  const safeText=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const validWebUrl=value=>{if(!value)return true;try{return ['http:','https:'].includes(new URL(value).protocol)}catch(_){return false}};
  function status(message,kind=''){const node=byId('projects-admin-status');if(node){node.textContent=message;node.className=`upload-status ${kind}`;}}
  function baseItems(){return Array.isArray(window.PORTFOLIO_PROJECTS)?JSON.parse(JSON.stringify(window.PORTFOLIO_PROJECTS)):[];}
  function renumber(){items.forEach((item,index)=>{item.order=index+1;});}
  function formValues(){return {title:byId('project-title').value.trim(),category:byId('project-category').value,status:byId('project-status').value,summary:byId('project-summary').value.trim(),problem:byId('project-problem').value.trim(),solution:byId('project-solution').value.trim(),tools:byId('project-tools').value.split(',').map(x=>x.trim()).filter(Boolean),implementation:byId('project-implementation').value.trim(),results:byId('project-results').value.trim(),evidence:byId('project-evidence').value.trim()};}
  function clearForm(){byId('project-edit-id').value='';byId('project-title').value='';byId('project-category').value=CATEGORIES[0];byId('project-status').value='Live';byId('project-summary').value='';byId('project-problem').value='';byId('project-solution').value='';byId('project-tools').value='';byId('project-implementation').value='';byId('project-results').value='';byId('project-evidence').value='';byId('project-form-title').textContent='Add a project';byId('project-save-btn').textContent='Add to project list';byId('project-cancel-btn').hidden=true;}
  function renderList(){
    const host=byId('project-admin-list');if(!host)return;
    if(!items.length){host.innerHTML='<p class="hint">No projects yet. Add the first entry above.</p>';return;}
    host.innerHTML=items.map((item,index)=>`<article class="project-admin-item"><div class="project-admin-meta"><strong>${safeText(item.title||'Untitled project')}</strong><small>${safeText(item.category||'')} · ${safeText(item.status||'Status missing')} · #${index+1}</small></div><div class="project-admin-actions"><button class="btn" type="button" data-action="edit" data-index="${index}">Edit</button><button class="btn" type="button" data-action="up" data-index="${index}" ${index===0?'disabled':''} aria-label="Move ${safeText(item.title)} up">↑</button><button class="btn" type="button" data-action="down" data-index="${index}" ${index===items.length-1?'disabled':''} aria-label="Move ${safeText(item.title)} down">↓</button><button class="btn" type="button" data-action="delete" data-index="${index}">Delete</button></div></article>`).join('');
    host.querySelectorAll('[data-action]').forEach(button=>button.addEventListener('click',()=>{
      const index=Number(button.dataset.index),action=button.dataset.action;if(!Number.isInteger(index)||!items[index])return;
      if(action==='edit'){
        const item=items[index];byId('project-edit-id').value=item.id;byId('project-title').value=item.title||'';byId('project-category').value=CATEGORIES.includes(item.category)?item.category:CATEGORIES[0];byId('project-status').value=STATUSES.includes(item.status)?item.status:'Active';byId('project-summary').value=item.summary||'';byId('project-problem').value=item.problem||'';byId('project-solution').value=item.solution||'';byId('project-tools').value=Array.isArray(item.tools)?item.tools.join(', '):'';byId('project-implementation').value=item.implementation||'';byId('project-results').value=item.results||'';byId('project-evidence').value=item.evidence||'';byId('project-form-title').textContent='Edit project';byId('project-save-btn').textContent='Save project changes';byId('project-cancel-btn').hidden=false;byId('project-title').focus();
      }else if(action==='up'||action==='down'){
        const next=index+(action==='up'?-1:1);if(next<0||next>=items.length)return;[items[index],items[next]]=[items[next],items[index]];renumber();renderList();saveProjectsDraft();status('Order updated. Publish to put it live.','ok');
      }else if(action==='delete'){
        if(!confirm(`Delete “${items[index].title||'this project'}” from the project list? It will leave the live site after you publish.`))return;items.splice(index,1);renumber();renderList();saveProjectsDraft();status('Project removed from the list. Publish to update the live site.','ok');
      }
    }));
  }
  function saveItem(){
    const data=formValues();
    if(!data.title||!data.summary||!data.problem||!data.solution||!data.implementation||!data.results)return status('Complete the title, short summary, business problem, proposed solution, implementation, and results/status.','err');
    if(!CATEGORIES.includes(data.category))return status('Choose one of the four supported project categories.','err');
    if(!STATUSES.includes(data.status))return status('Choose Live, Completed, In Progress, or Active.','err');
    if(!validWebUrl(data.evidence))return status('Evidence URL must use http or https.','err');
    const editId=byId('project-edit-id').value;
    let id=editId||data.title.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,52)||`project-${Date.now()}`;
    const base=id;let suffix=2;while(items.some(item=>item.id===id&&item.id!==editId))id=`${base}-${suffix++}`;
    const old=items.find(item=>item.id===editId);
    const item={...(old||{}),id,title:data.title,category:data.category,status:data.status,summary:data.summary,problem:data.problem,solution:data.solution,tools:data.tools,implementation:data.implementation,results:data.results,evidence:data.evidence,order:old?.order||items.length+1};
    const index=items.findIndex(value=>value.id===editId);if(index>=0)items[index]=item;else items.push(item);
    renumber();renderList();clearForm();saveProjectsDraft();status('Project saved to the list. Use Save & Publish Projects when ready.','ok');
  }
  function validateProjects(){
    if(!Array.isArray(items))throw new Error('Project list is malformed.');
    const ids=new Set();
    items.forEach((item,index)=>{
      if(!item||!item.id||ids.has(item.id))throw new Error('Project IDs must be unique and non-empty.');ids.add(item.id);
      if(!String(item.title||'').trim()||!String(item.summary||'').trim()||!CATEGORIES.includes(item.category)||!STATUSES.includes(item.status)||!String(item.problem||'').trim()||!String(item.solution||'').trim()||!String(item.implementation||'').trim()||!String(item.results||'').trim())throw new Error(`Complete every required field for “${item.title||`project ${index+1}`}”.`);
      if(!Array.isArray(item.tools))throw new Error(`Tools must be a list for “${item.title}”.`);
      if(!validWebUrl(item.evidence||'')||(item.evidenceExtras||[]).some(url=>!validWebUrl(url)))throw new Error(`Evidence link for “${item.title}” must use http or https.`);
    });
  }
  function readCurrentSource(source){
    try{return Function('window',`${source}\nreturn {projects:PORTFOLIO_PROJECTS,resume:RESUME_URL,updatedAt:RESUME_UPDATED_AT,hidden:RESUME_BUTTON_HIDDEN,automations:AUTOMATION_PROJECTS,voice:voiceDemos};`)({});}
    catch(error){throw new Error(`Could not safely parse entries-data.js (${error.message}). Publish stopped.`);}
  }
  function replaceArrayDeclaration(source,name,value){
    const marker=`const ${name} = [`;const start=source.indexOf(marker);if(start<0)throw new Error(`Could not find ${name} in entries-data.js.`);
    const open=start+marker.length-1;let depth=0,quote='',escape=false,lineComment=false,blockComment=false;
    for(let i=open;i<source.length;i++){
      const ch=source[i],next=source[i+1];
      if(lineComment){if(ch==='\n')lineComment=false;continue;}if(blockComment){if(ch==='*'&&next==='/'){blockComment=false;i++;}continue;}
      if(quote){if(escape){escape=false;continue;}if(ch==='\\'){escape=true;continue;}if(ch===quote)quote='';continue;}
      if(ch==='/'&&next==='/'){lineComment=true;i++;continue;}if(ch==='/'&&next==='*'){blockComment=true;i++;continue;}
      if(ch==='"'||ch==="'"||ch==='`'){quote=ch;continue;}
      if(ch==='[')depth++;else if(ch===']'){depth--;if(depth===0){let end=i+1;while(/\s/.test(source[end]||''))end++;if(source[end]!==';')throw new Error(`Unexpected end of ${name} declaration.`);end++;return source.slice(0,start)+`const ${name} = ${JSON.stringify(value,null,2)};`+source.slice(end);}}
    }
    throw new Error(`Could not find the end of ${name} in entries-data.js.`);
  }
  const encodeBase64Utf8=text=>btoa(unescape(encodeURIComponent(text)));
  async function publishProjects(){
    const button=byId('projects-publish-btn'),token=window.getGithubToken?.();if(!token){status('Unlock admin and add your GitHub PAT above before publishing.','err');return;}
    try{validateProjects();}catch(error){status(error.message,'err');return;}
    button.disabled=true;button.textContent='Publishing safely…';
    try{
      const file=await window.githubJson(token,'entries-data.js');if(!file?.content||!file.sha)throw new Error('GitHub returned incomplete entries-data.js; publish cancelled.');
      const original=decodeURIComponent(escape(atob(file.content.replace(/\s/g,''))));const live=readCurrentSource(original);
      if(!Array.isArray(live.projects)||!Array.isArray(live.voice)||!Array.isArray(live.automations))throw new Error('Required voice or automation data is missing; publish cancelled.');
      const updated=replaceArrayDeclaration(original,'PORTFOLIO_PROJECTS',items);const check=readCurrentSource(updated);
      if(!Array.isArray(check.projects)||!Array.isArray(check.voice)||!Array.isArray(check.automations))throw new Error('Generated entries-data.js failed its safety check.');
      status('Creating a timestamped entries-data.js backup…');
      const backup=await window.backupGithubFile(token,'entries-data.js',file.content,file.sha);
      const result=await window.githubJson(token,'entries-data.js',{method:'PUT',headers:{'Authorization':`token ${token}`,'Content-Type':'application/json','Accept':'application/vnd.github+json'},body:JSON.stringify({message:'Update portfolio project case studies',content:encodeBase64Utf8(updated),sha:file.sha})});
      const event={at:new Date().toISOString(),action:'publish',file:'entries-data.js',backupPath:backup.path,backupUrl:backup.url,commitUrl:result.commit?.html_url||''};
      window.recordPublish?.(event);await window.appendAuditLog?.(token,event);
      window.PORTFOLIO_PROJECTS=JSON.parse(JSON.stringify(items));localStorage.removeItem(DRAFT_KEY);const note=byId('draft-note');if(note)note.textContent='Projects published';status('Projects published. Voice samples, resume settings, and automation records were preserved; backup created first.','ok');
    }catch(error){status(`Publish stopped: ${error.message}`,'err');}
    finally{button.disabled=false;button.textContent='Save & Publish Projects';}
  }
  window.initProjectsAdmin=function(){
    let saved=null;try{saved=JSON.parse(localStorage.getItem(DRAFT_KEY)||'null')}catch(_){localStorage.removeItem(DRAFT_KEY)}
    items=saved&&Array.isArray(saved.projects)?saved.projects:baseItems();renumber();renderList();if(saved){const note=byId('draft-note');if(note)note.textContent='Projects list restored';}
  };
  window.saveProjectsDraft=function(){localStorage.setItem(DRAFT_KEY,JSON.stringify({projects:items,savedAt:new Date().toISOString()}));};
  byId('project-save-btn')?.addEventListener('click',saveItem);
  byId('project-cancel-btn')?.addEventListener('click',()=>{clearForm();status('Edit cancelled.','')});
  byId('projects-publish-btn')?.addEventListener('click',publishProjects);
})();
