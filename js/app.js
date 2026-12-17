const byId=id=>document.getElementById(id);
const pages=new Map([...document.querySelectorAll('template')].map(t=>[t.id.slice(5),t]));
const banner=byId('demo');
let lifecycle;
function go(path){
  if(location.hash==='#'+path) render();
  else location.hash=path;
}
function render(message=''){
  lifecycle?.abort();
  lifecycle=new AbortController();
  const {signal}=lifecycle;
  const [,route,...parts]=location.hash.split('/');
  const section=parts.join('/')||'dashboard';
  let page=route||'home';
  if(page==='admin') page=!state.loggedIn||section==='login'?'admin-login':section==='staff'?'staff':'admin';
  if(!pages.has(page)&&!['admin','staff'].includes(page)) page='home';
  document.body.className=page==='admin-login'?'admin-login-page':page==='field'?'field-page':['admin','staff'].includes(page)?'admin-page':'public-page';
  document.body.replaceChildren(banner);
  if(message){
    const note=document.createElement('p');
    note.className='demo-note';note.role='status';note.textContent=message;
    banner.after(note);
  }
  if(page==='admin'||page==='staff'){
    document.body.insertAdjacentHTML('beforeend',(page==='admin'?adminView:staffView)(dashboard()));
  }else document.body.append(pages.get(page).content.cloneNode(true));
  for(const a of document.querySelectorAll('a[href]')){
    const href=a.getAttribute('href');
    if(href.startsWith('#/')) continue;
    if(href.startsWith('/admin?')){
      const u=new URL(href,location.href);
      a.href='#/admin/'+u.hash.slice(1);
      a.onclick=e=>{e.preventDefault();state.selectedReview=u.searchParams.get('review');state.selectedStatus=u.searchParams.get('status');go(a.hash.slice(1))};
    }else if(href.startsWith('/')) a.href='#'+href.replace('#','/');
    else if(href.startsWith('#')){
      if(page==='admin') a.href='#/admin/'+href.slice(1);
      else a.onclick=e=>{e.preventDefault();byId(href.slice(1))?.scrollIntoView()};
    }
  }
  if(page==='admin') adminUI(signal,section);
  if(page==='field') fieldUI();
  navigationUI(signal);
  if(['home','map'].includes(page)){mapUI(signal);metrics_counterUI(signal)}
  if(page==='map') project_galleryUI(signal);
  if(page==='partner') partnerUI(signal);
  document.title=(document.querySelector('h1')?.textContent||'Solomon Rise & Care')+' · INTEX Demo';
  window.scrollTo(0,0);
  if(page==='about') byId(section)?.scrollIntoView();
}
document.addEventListener('submit',event=>{
  event.preventDefault();
  const form=event.target,action=form.dataset.action;
  if(!action)return;
  const data=new FormData(form,event.submitter);
  const values=Object.fromEntries(data);
  if(action==='/partner'){
    state.requests.unshift({...values,request_id:++state.serial,created_at:new Date(),request_status:'pending',pillar_name:pillars[values.pillar_id-1]});
    state.selectedStatus='pending';
    return go('/thanks');
  }
  if(action==='/admin/login'){state.loggedIn=true;return go('/admin/dashboard')}
  if(action==='/admin/logout'){state.loggedIn=false;return go('/admin/login')}
  if(!state.loggedIn)return;
  if(form.classList.contains('filter-form')){
    if(values.status)state.selectedStatus=values.status;
    if(values.review)state.selectedReview=values.review;
    return render();
  }
  const [,,table,key,operation]=action.split('/');
  const id=Number(key)||++state.serial;
  let notice='Demo updated for this session.';
  switch(table){
    case 'partnerships':
      state.requests.find(r=>r.request_id===id).request_status=values.status;
      notice='Inquiry '+values.status+'. No email was sent.';
      break;
    case 'submissions': {
      const entry=state.submissions.find(s=>s.submission_id===id);
      if(values.decision==='withdrawn'){
        entry.photos.forEach(p=>{p.consent_state='withdrawn';p.public_photo_allowed=false});
        entry.review_status='rejected';
      }else entry.review_status=values.decision;
      notice=values.decision==='withdrawn'?'Photo consent withdrawn.':'Submission '+values.decision+'.';
      break;
    }
    case 'workers': {
      const worker=state.workers.find(w=>w.worker_id===id);
      if(!key)state.workers.push({...state.islands.find(i=>i.island_id===Number(values.island_id)),worker_id:id,worker_name:values.full_name,worker_code:'FW-'+id,access_code:'DEMO'+String(id).padStart(4,'0'),is_active:true});
      else if(operation==='toggle')worker.is_active=!worker.is_active;
      else {
        state.assignments=state.assignments.filter(a=>a.worker_id!==id);
        for(const project_id of data.getAll('project_ids')) state.assignments.push({worker_id:id,project_id:Number(project_id)});
      }
      break;
    }
    case 'staff': {
      const staff=state.accounts.find(a=>a.admin_id===id);
      if(!key){
        if(state.accounts.some(a=>a.email.toLowerCase()===values.email.toLowerCase()))return render('This demo email is already in use.');
        state.accounts.unshift({...values,admin_id:id,is_active:true,must_change_password:true});
        notice='Demo account created. No credentials were issued.';
      }else if(operation==='role')staff.role=values.role;
      else if(operation==='status')staff.is_active=values.status==='active';
      else notice='Temporary password reset simulated. No password was generated.';
      break;
    }
    default:return;
  }
  state.auditRows.unshift({action:operation||'created',target_id:id,target_table:table,created_at:new Date(),full_name:'Alex Reed'});
  render(notice);
});
byId('reset').onclick=()=>{
  state=initialState();
  history.replaceState(null,'','#/');
  render('Demo reset. All changes cleared.');
};
window.addEventListener('hashchange',()=>render());
render();
