(()=>{
  'use strict';
  const FILE_PATH='resume/Yash-Chaudhary-Resume.pdf';
  const MAX_BYTES=15*1024*1024;
  const byId=id=>document.getElementById(id);
  const encodeBase64Utf8=text=>btoa(unescape(encodeURIComponent(text)));
  const decodeUtf8Base64=text=>decodeURIComponent(escape(atob(String(text||'').replace(/\s/g,''))));
  const validUrl=value=>{try{const url=new URL(String(value||''));return ['http:','https:'].includes(url.protocol)?url.href:''}catch(_){return ''}};
  function status(message,kind=''){const node=byId('resume-admin-status');if(node){node.textContent=message;node.className=`upload-status ${kind}`;}}
  function timeLabel(value){if(!value)return 'Last updated: not recorded';const date=new Date(value);return Number.isNaN(date.getTime())?'Last updated: not recorded':`Last updated: ${date.toLocaleString(undefined,{year:'numeric',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})}`;}
  function renderCurrent(){
    const raw=window.RESUME_URL||'',url=validUrl(raw),hidden=window.RESUME_BUTTON_HIDDEN===true;
    const info=byId('resume-current-status'),open=byId('resume-open-live'),time=byId('resume-updated-time'),toggle=byId('resume-hidden-toggle'),external=byId('resume-external-url');
    if(info)info.textContent=url?(hidden?'Resume is live; the public Resume buttons are hidden.':'Resume is live and available from the public site.'):'No resume configured. Public actions will say “Resume coming soon.”';
    if(open){open.hidden=!url;open.href=url||'#';}
    if(time)time.textContent=timeLabel(window.RESUME_UPDATED_AT||'');
    if(toggle)toggle.checked=hidden;
    if(external)external.value=raw||'';
  }
  async function readEntries(token){
    const file=await window.githubJson(token,'entries-data.js');if(!file?.content||!file.sha)throw new Error('GitHub returned incomplete entries-data.js.');
    const source=decodeUtf8Base64(file.content);
    let parsed;try{parsed=Function('window',`${source}\nreturn {resume:RESUME_URL,updatedAt:RESUME_UPDATED_AT,hidden:RESUME_BUTTON_HIDDEN,voice:voiceDemos,automations:AUTOMATION_PROJECTS,projects:PORTFOLIO_PROJECTS};`)({});}catch(error){throw new Error(`Could not safely read entries-data.js: ${error.message}`)}
    if(!Array.isArray(parsed.voice)||!Array.isArray(parsed.automations)||!Array.isArray(parsed.projects))throw new Error('Required projects, voice, or automation data is missing; publish cancelled.');
    return {file,source,parsed};
  }
  function setStringConst(source,name,value){
    const re=new RegExp(`(const\\s+${name}\\s*=\\s*)(?:"(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*')\\s*;`);
    if(!re.test(source))throw new Error(`Could not find ${name} in entries-data.js.`);
    return source.replace(re,(_,prefix)=>`${prefix}${JSON.stringify(value)};`);
  }
  function setBooleanConst(source,name,value){
    const re=new RegExp(`(const\\s+${name}\\s*=\\s*)(?:true|false)\\s*;`);
    if(!re.test(source))throw new Error(`Could not find ${name} in entries-data.js.`);
    return source.replace(re,(_,prefix)=>`${prefix}${value?'true':'false'};`);
  }
  function updateMetadata(source,url,updatedAt,hidden){
    let next=setStringConst(source,'RESUME_URL',url);
    next=setStringConst(next,'RESUME_UPDATED_AT',updatedAt);
    next=setBooleanConst(next,'RESUME_BUTTON_HIDDEN',hidden);
    try{Function('window',`${next}\nreturn {projects:PORTFOLIO_PROJECTS,voice:voiceDemos,automations:AUTOMATION_PROJECTS,resume:RESUME_URL,updatedAt:RESUME_UPDATED_AT,hidden:RESUME_BUTTON_HIDDEN};`)({});}
    catch(error){throw new Error(`Resume metadata did not pass the JavaScript check: ${error.message}`)}
    return next;
  }
  async function publishMetadata(url,updatedAt,hidden){
    const token=window.getGithubToken?.();if(!token)throw new Error('Unlock admin and add your GitHub PAT above before publishing.');
    const current=await readEntries(token),updated=updateMetadata(current.source,url,updatedAt,hidden);
    const backup=await window.backupGithubFile(token,'entries-data.js',current.file.content,current.file.sha);
    const result=await window.githubJson(token,'entries-data.js',{method:'PUT',headers:{'Authorization':`token ${token}`,'Content-Type':'application/json','Accept':'application/vnd.github+json'},body:JSON.stringify({message:'Update public resume settings',content:encodeBase64Utf8(updated),sha:current.file.sha})});
    const event={at:new Date().toISOString(),action:'publish',file:'entries-data.js',backupPath:backup.path,backupUrl:backup.url,commitUrl:result.commit?.html_url||''};
    window.recordPublish?.(event);await window.appendAuditLog?.(token,event);
    window.RESUME_URL=url;window.RESUME_UPDATED_AT=updatedAt;window.RESUME_BUTTON_HIDDEN=hidden;renderCurrent();return event;
  }
  async function uploadResume(){
    const input=byId('resume-pdf-file'),file=input?.files?.[0];if(!file)return status('Choose the actual resume PDF first. No placeholder file will be published.','err');
    if(!file.name.toLowerCase().endsWith('.pdf')||(file.type&&file.type!=='application/pdf'))return status('This manager accepts PDF files only.','err');
    if(file.size>MAX_BYTES)return status('PDF must be 15 MB or smaller.','err');
    if(file.size===0)return status('The selected PDF is empty.','err');
    const bytes=new Uint8Array(await file.arrayBuffer());
    if(new TextDecoder().decode(bytes.subarray(0,5))!=='%PDF-')return status('The selected file does not contain a valid PDF header.','err');
    const token=window.getGithubToken?.();if(!token)return status('Unlock admin and add your GitHub PAT above before publishing.','err');
    const button=byId('resume-upload-publish');button.disabled=true;button.textContent='Uploading safely…';
    try{
      const current=await readEntries(token);let oldPdf=null;
      try{oldPdf=await window.githubJson(token,FILE_PATH);}catch(error){if(!/not found|404/i.test(error.message||''))throw error;}
      if(oldPdf&&!oldPdf.sha)throw new Error('GitHub returned the existing PDF without a SHA; overwrite cancelled.');
      const entriesBackup=await window.backupGithubFile(token,'entries-data.js',current.file.content,current.file.sha);
      let pdfBackup=null;if(oldPdf?.content&&oldPdf.sha)pdfBackup=await window.backupGithubFile(token,FILE_PATH,oldPdf.content,oldPdf.sha);
      let binary='';for(let offset=0;offset<bytes.length;offset+=0x8000)binary+=String.fromCharCode(...bytes.subarray(offset,offset+0x8000));
      const stamp=Date.now(),updatedAt=new Date(stamp).toISOString(),resumeUrl=`${location.origin}/${FILE_PATH}?v=${stamp}`;
      const pdfResult=await window.githubJson(token,FILE_PATH,{method:'PUT',headers:{'Authorization':`token ${token}`,'Content-Type':'application/json','Accept':'application/vnd.github+json'},body:JSON.stringify({message:'Publish resume PDF',content:btoa(binary),...(oldPdf?.sha?{sha:oldPdf.sha}:{})})});
      const updated=updateMetadata(current.source,resumeUrl,updatedAt,false);
      const entryResult=await window.githubJson(token,'entries-data.js',{method:'PUT',headers:{'Authorization':`token ${token}`,'Content-Type':'application/json','Accept':'application/vnd.github+json'},body:JSON.stringify({message:'Update public resume URL',content:encodeBase64Utf8(updated),sha:current.file.sha})});
      const pdfEvent=pdfBackup?{at:updatedAt,action:'publish',file:FILE_PATH,backupPath:pdfBackup.path,backupUrl:pdfBackup.url,commitUrl:pdfResult.commit?.html_url||''}:null;
      const entryEvent={at:updatedAt,action:'publish',file:'entries-data.js',backupPath:entriesBackup.path,backupUrl:entriesBackup.url,commitUrl:entryResult.commit?.html_url||''};
      if(pdfEvent)window.recordPublish?.(pdfEvent);window.recordPublish?.(entryEvent);await window.appendAuditLog?.(token,entryEvent);
      window.RESUME_URL=resumeUrl;window.RESUME_UPDATED_AT=updatedAt;window.RESUME_BUTTON_HIDDEN=false;renderCurrent();
      const note=byId('resume-picked-file');if(note)note.textContent=`Published ${file.name} to /${FILE_PATH}.`;
      input.value='';status('Resume PDF uploaded and published. Both commits completed with backup-first protection.','ok');
    }catch(error){status(`Publish stopped: ${error.message}`,'err');}
    finally{button.disabled=false;button.textContent='Upload & Publish Resume';}
  }
  async function publishExternalLink(){
    const input=byId('resume-external-url'),url=validUrl(input?.value.trim());if(!url)return status('Enter a valid public http or https resume URL.','err');
    const button=byId('resume-link-publish');button.disabled=true;button.textContent='Publishing safely…';
    try{await publishMetadata(url,new Date().toISOString(),window.RESUME_BUTTON_HIDDEN===true);status('Resume link published. The live CTA now opens this URL.','ok');}
    catch(error){status(`Publish stopped: ${error.message}`,'err');}
    finally{button.disabled=false;button.textContent='Save & Publish Link';}
  }
  async function publishHiddenSetting(hidden){
    const toggle=byId('resume-hidden-toggle');if(toggle)toggle.disabled=true;
    try{await publishMetadata(window.RESUME_URL||'',window.RESUME_UPDATED_AT||'',!!hidden);status(hidden?'Public Resume buttons are now hidden.':'Public Resume buttons are visible.','ok');}
    catch(error){if(toggle)toggle.checked=window.RESUME_BUTTON_HIDDEN===true;status(`Display setting was not published: ${error.message}`,'err');}
    finally{if(toggle)toggle.disabled=false;}
  }
  function setResumeMode(mode){
    const external=mode==='external';byId('resume-upload-mode').hidden=external;byId('resume-external-mode').hidden=!external;
    document.querySelectorAll('[data-resume-mode]').forEach(button=>{const active=button.dataset.resumeMode===mode;button.classList.toggle('is-active',active);button.setAttribute('aria-pressed',String(active));});
  }
  window.initResumeManager=function(){renderCurrent();};
  document.querySelectorAll('[data-resume-mode]').forEach(button=>button.addEventListener('click',()=>setResumeMode(button.dataset.resumeMode)));
  byId('resume-pdf-file')?.addEventListener('change',event=>{const file=event.target.files?.[0];const node=byId('resume-picked-file');if(node)node.textContent=file?`${file.name} · ${(file.size/1048576).toFixed(1)} MB · uploads to /${FILE_PATH}`:`Uploads to /${FILE_PATH}.`});
  byId('resume-upload-publish')?.addEventListener('click',uploadResume);
  byId('resume-link-publish')?.addEventListener('click',publishExternalLink);
  byId('resume-hidden-toggle')?.addEventListener('change',event=>publishHiddenSetting(event.target.checked));
  renderCurrent();
})();
