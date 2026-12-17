function fieldUI(){
  const worker=state.workers.find(w=>w.worker_id===state.workerId&&w.is_active);
  const access=byId('worker-access'), picker=byId('worker-code'), project=byId('project-id');
  const form=byId('field-entry-form'), queue=byId('field-queue');
  const network=document.createElement('button');
  network.id='network-status';network.className='network-status';
  byId('network-status').replaceWith(network);
  function status(){
    network.textContent=state.offline?'Demo offline · Reconnect':'Demo online · Go offline';
    byId('offline-explanation').hidden=!state.offline;
    const items=state.queue.filter(s=>s.worker_id===state.workerId);
    byId('queue-status').textContent='Items waiting to sync: '+items.length;
    byId('sync-now').disabled=state.offline||!items.length;
    byId('queued-items').replaceChildren();
    for(const entry of items){
      const li=document.createElement('li');
      li.textContent=entry.project_title+' · '+entry.submission_date+' · waiting to sync';
      byId('queued-items').append(li);
    }
    if(!items.length)byId('queued-items').textContent='No records waiting to sync.';
  }
  function sync(){
    const items=state.queue.filter(s=>s.worker_id===state.workerId);
    state.submissions.unshift(...items);
    state.queue=state.queue.filter(s=>s.worker_id!==state.workerId);
    if(items.length){state.selectedReview='pending';byId('field-message').textContent='Simulated sync complete. Records available for admin review.'}
    status();
  }
  network.onclick=()=>{state.offline=!state.offline;if(!state.offline&&worker)sync();else status()};
  status();
  if(!worker){
    for(const w of state.workers.filter(w=>w.is_active))picker.add(new Option(w.worker_name+' · '+w.island_name,w.worker_id));
    if(!picker.length)byId('access-message').textContent='No active workers. Reactivate one in Admin or reset the demo.';
    access.onsubmit=e=>{e.preventDefault();if(picker.value){state.workerId=Number(picker.value);render()}};
    return;
  }
  access.hidden=true;
  for(const id of ['worker-menu','worker-workspace','field-status-row'])byId(id).hidden=false;
  byId('switch-worker').onclick=()=>{state.workerId=null;render()};
  byId('sync-now').onclick=sync;
  byId('worker-cache-status').textContent=worker.worker_name+' · Simulated sync';
  for(const p of state.projects.filter(p=>state.assignments.some(a=>a.worker_id===worker.worker_id&&a.project_id===p.project_id)))
    project.add(new Option(p.project_title,p.project_id));
  project.disabled=project.length===1;
  byId('save-entry').disabled=project.disabled;
  if(project.disabled) byId('worker-cache-status').textContent+=' · No projects assigned';
  for(const tab of ['record','queue'])byId(tab+'-tab').onclick=()=>{
    form.hidden=tab==='queue';queue.hidden=!form.hidden;
    byId('record-tab').setAttribute('aria-pressed',!form.hidden);
    byId('queue-tab').setAttribute('aria-pressed',form.hidden);
  };
  const today=new Date().toLocaleDateString('sv-SE');
  byId('work-date').value=byId('work-date').max=today;
  byId('report-month').value=byId('report-month').max=today.slice(0,7);
  const types=document.querySelectorAll('[data-record-type]');
  for(const btn of types)btn.onclick=()=>{
    byId('record-type').value=btn.dataset.recordType;
    for(const b of types){
      b.setAttribute('aria-pressed',b===btn);
      const fields=byId(b.dataset.recordType+'-fields');
      fields.hidden=b!==btn;
      fields.querySelectorAll('input').forEach(i=>i.disabled=fields.hidden);
    }
  };
  let gps={};
  byId('capture-gps').onclick=()=>{
    gps={latitude:-9.4,longitude:160.1};
    byId('gps-status').textContent='Sample coordinates · -9.4, 160.1';
    byId('remove-gps').hidden=false;
  };
  byId('remove-gps').onclick=()=>{gps={};byId('gps-status').textContent='Sample location removed.';byId('remove-gps').hidden=true};
  const getPhotos=setupPhotos();
  form.onsubmit=e=>{
    e.preventDefault();
    const photos=getPhotos();
    if(photos.some(p=>p.contains_people&&(!p.consented_by.trim()||(p.is_minor_in_photo&&!p.guardian_name.trim())))){
      byId('field-message').textContent='Enter fictional permission and guardian names.';return;
    }
    const business=byId('record-type').value==='business';
    const metrics={...gps,site:byId('site-name').value||null};
    for(const key of business?['report-month','employees','hours-worked','monthly-revenue']:['people-served'])
      metrics[key==='report-month'?'reporting_month':key.replaceAll('-','_')]=byId(key).value;
    const entry={...state.projects.find(p=>p.project_id===Number(project.value)),worker_id:worker.worker_id,worker_code:worker.worker_code,worker_name:worker.worker_name,
      submission_id:++state.serial,submission_date:business?metrics.reporting_month+'-01':byId('work-date').value,review_status:'pending',
      metrics,notes:byId('caption').value,photos:photos.map(p=>({...p,photo_id:++state.serial}))};
    if(state.offline)state.queue.unshift(entry);
    else {state.submissions.unshift(entry);state.selectedReview='pending'}
    render(state.offline?'Queued in memory. Reconnect to simulate sync.':'Simulated sync complete. Record available for admin review.');
  };
}
