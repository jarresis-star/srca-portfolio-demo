const pillars=['Education','Basic Human Needs','Job Creation'];
function initialState(){
  const islands=[['Guadalcanal',-9.6,160.2],['Malaita',-8.95,161],['Makira',-10.5,161.8],['Santa Isabel',-8,159],['Choiseul',-7.1,157.1],['New Georgia',-8.2,157.5],['Gizo',-8.1,156.84],['Rennell',-11.65,160.25]]
    .map(([island_name,center_lat,center_lng],i)=>({island_id:i+1,island_name,center_lat,center_lng,active_project_count:2}));
  const programs=[
    ['Reading circles','Volunteer tutors lead weekly reading groups for primary students.'],
    ['Rainwater access','Local crews install shared rainwater tanks and maintain pumps.'],
    ['Carpentry workshop','Apprentices practice repairs and learn to price their work.'],
    ['Classroom supplies','Teachers share books and learning materials between schools.'],
    ['Safe homes','Families and volunteers repair roofing and washing facilities.'],
    ['Market skills','Small business owners track expenses and plan for seasonal demand.']
  ];
  const projects=Array.from({length:16},(_,i)=>{
    const island=islands[i%8], [title,public_summary]=programs[i%6];
    return {...island,project_title:island.island_name+' · '+title,project_id:i+1,pillar_name:pillars[i%3],public_summary};
  });
  const workers=['Mara Vale','Jon Tavi','Ella Koro','Sam Nalo','Ava Leni','Noah Tevi','Mia Ralo','Oren Pell'].map((worker_name,i)=>({
    ...islands[i],worker_name,worker_id:i+1,worker_code:'FW-0'+(i+1),access_code:'DEMO000'+(i+1),is_active:i!==7
  }));
  const assignments=projects.map(p=>({project_id:p.project_id,worker_id:p.island_id}));
  const accounts=['Alex Reed','Jo Harper','Lea Wood','Eli Keen','Ruby West'].map((full_name,i)=>({
    admin_id:i+1,full_name,email:'staff'+(i+1)+'@example.org',role:['admin','editor','viewer'][i%3],is_active:i!==4,mfa_enabled:true
  }));
  const requests=['Harbour Books','Cedar Water Fund','Seagrass College','Coral Tools','Bay Literacy Circle','Palm Builders','Inlet Trust','Reef Learning','Shoreline Guild'].map((organization_name,i)=>({
    request_id:i+1,organization_name,contact_name:['Bea Cloud','Ari Ellis','Finn Marsh'][i%3],email:'partner'+i+'@example.org',
    location:['Auckland','Sydney','Portland'][i%3],partner_type:['donor','funder','university','business','other'][i%5],
    pillar_name:pillars[i%3],message:['Could we donate early readers for two classrooms?','We would like to fund spare parts for village water pumps.','Could our instructors lead a course in estimating project costs?'][i%3],
    consent_to_contact:true,request_status:['pending','accepted','denied'][Math.floor(i/3)],created_at:'2026-11-'+(25-i)
  }));
  const submissions=projects.slice(0,12).map((p,i)=>{
    const {worker_name,worker_code,worker_id}=workers[i%8];
    return {...p,worker_name,worker_code,worker_id,submission_id:i+1,submission_date:'2026-11-'+(26-i),review_status:['pending','approved','rejected'][Math.floor(i/4)],
      metrics:i%3===2?{reporting_month:'2026-10',employees:4,hours_worked:148,monthly_revenue:3210}:{people_served:20+i},
      notes:['Learning materials distributed.','Pump inspection completed.','Workshop attendance recorded.'][i%3],
      photos:i%3===0?[]:[{photo_id:i+1,photo_url:'images/map-sample-'+(i%3===1?'water':'skills')+'.jpg',consent_state:i===2?'unverified':i===8?'withdrawn':'not_required',public_photo_allowed:i!==2&&i!==8}]};
  });
  return {islands,projects,workers,assignments,accounts,requests,submissions,queue:[],auditRows:[{action:'worker.projects_updated',target_table:'field_workers',target_id:1,full_name:'Alex Reed',created_at:'2026-11-20'}],
    selectedReview:'pending',selectedStatus:'pending',loggedIn:false,workerId:null,offline:false,serial:100};
}
let state=initialState();
const publishable=p=>p.public_photo_allowed && ['confirmed','not_required'].includes(p.consent_state);
function publicProjects(id){
  return state.projects.filter(p=>p.island_id===id).map(p=>({...p,photos:state.submissions
    .filter(s=>s.project_id===p.project_id && s.review_status==='approved').flatMap(s=>s.photos).filter(publishable)}));
}
function dashboard(){
  const {submissions,requests,selectedReview,selectedStatus}=state;
  const pending=submissions.filter(s=>s.review_status==='pending');
  return {...state,user:{id:1,name:'Alex Reed',role:'admin'},roles:['admin','editor','viewer'],temporaryPasswordExpired:()=>false,
    flash:'',error:'',fmtDate:d=>new Date(d).toLocaleDateString('en-US',{timeZone:'UTC'}),fmtDateTime:d=>new Date(d).toLocaleString('en-US'),
    metrics:{activeProjects:state.projects.length,pendingRequests:requests.filter(r=>r.request_status==='pending').length,
      pendingSubmissions:pending.length,pendingPhotos:pending.flatMap(s=>s.photos).length,
      approvedPhotos:submissions.filter(s=>s.review_status==='approved').flatMap(s=>s.photos).filter(publishable).length},
    requests:requests.filter(r=>selectedStatus==='all'||r.request_status===selectedStatus),
    submissions:submissions.filter(s=>selectedReview==='all'||s.review_status===selectedReview)};
}
