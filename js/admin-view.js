// Generated from the original layout by portfolio-build.cjs
const adminView = function anonymous(locals, escapeFn, include, rethrow
) {
escapeFn = escapeFn || function (markup) {
  return markup == undefined
    ? ''
    : String(markup)
      .replace(_MATCH_HTML, encode_char);
};
var _ENCODE_HTML_RULES = {
      "&": "&amp;"
    , "<": "&lt;"
    , ">": "&gt;"
    , '"': "&#34;"
    , "'": "&#39;"
    }
  , _MATCH_HTML = /[&<>'"]/g;
function encode_char(c) {
  return _ENCODE_HTML_RULES[c] || c;
};
;
  var __output = "";
  function __append(s) { if (s !== undefined && s !== null) __output += s }
  with (locals || {}) {
    ;  const photoConsentLabels = {
  confirmed: 'Consent confirmed',
  not_required: 'No people — consent not required',
  unverified: 'Consent unverified',
  withdrawn: 'Consent withdrawn',
}; 
    ; __append("\n\n  <header class=\"admin-topbar\">\n    <a class=\"brand\" href=\"/admin#dashboard\" aria-label=\"SR&C Admin dashboard\"><img src=\"brand/srca-inline.svg\" alt=\"\" width=\"36\" height=\"36\"><span>SR&amp;C <b>Admin</b></span></a>\n    <div class=\"admin-user\"><span>")
    ; __append(escapeFn( user.name ))
    ; __append(" · ")
    ; __append(escapeFn( user.role ))
    ; __append("</span>\n      <form autocomplete=\"off\" method=\"post\" data-action=\"/admin/logout\"><button class=\"link-button\" type=\"submit\">Sign out</button></form>\n    </div>\n  </header>\n  <div class=\"admin-layout\">\n    <aside class=\"admin-sidebar\">\n      ")
    ;  const iconPaths = {
          dashboard: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
          projects: '<rect x="8" y="3" width="8" height="4" rx="1"/><path d="M16 5h2a2 2 0 0 1 2 2v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a2 2 0 0 1 2-2h2m2 7h6m-6 4h6M8 12h.01M8 16h.01"/>',
          workers: '<rect x="9" y="3" width="6" height="6" rx="1"/><rect x="3" y="15" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M12 9v3m-6 3v-3h12v3"/>',
          'field-review': '<rect x="8" y="3" width="8" height="4" rx="1"/><path d="M16 5h2a2 2 0 0 1 2 2v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a2 2 0 0 1 2-2h2m0 9 3 3 5-5"/>',
          partnerships: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
          supporters: '<path d="m3 10 4-5 5 3 5-3 4 5-6 7a2 2 0 0 1-3 0l-2-2m-3-3 5-4 3 3m-9 2 4 4m-8-7 4 5"/>',
          audit: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
          cms: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a16 16 0 0 1 0 18 16 16 0 0 1 0-18"/>',
          consent: '<path d="m12 3 8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6zM8 12l3 3 5-5"/>',
          staff: '<circle cx="10" cy="7" r="4"/><path d="M3 21v-2a6 6 0 0 1 6-6h2m6 1v7m-3.5-3.5h7"/>'
        };
        const navGroups = [
          ['Workspace', [['dashboard','Dashboard'],['projects','Projects'],['workers','Organization'],['field-review','Field submissions']]],
          ['Relationship management', [['partnerships','Partnership requests'],['supporters','Supporters']]],
          ['Website management', [['cms','Site management'],['consent','Consent management']]],
          ['Administration', [['audit','Activity log'], ...(user.role === 'admin' ? [['staff','Staff accounts']] : [])]]
        ]; 
    ; __append("\n      <nav class=\"sidebar-nav\" aria-label=\"Admin sections\">\n        ")
    ;  navGroups.forEach(([group, items]) => { 
    ; __append("\n          <div class=\"sidebar-group\">\n            <p class=\"sidebar-label\">")
    ; __append(escapeFn( group ))
    ; __append("</p>\n            ")
    ;  items.forEach(([id,label,planned]) => { 
    ; __append("\n              ")
    ;  if (planned) { 
    ; __append("<span class=\"sidebar-item sidebar-planned\" aria-disabled=\"true\">\n              ")
    ;  } else if (id === 'staff') { 
    ; __append("<a class=\"sidebar-item\" href=\"/admin/staff\">\n              ")
    ;  } else { 
    ; __append("<a class=\"sidebar-item\" href=\"#")
    ; __append(escapeFn( id ))
    ; __append("\" data-admin-tab=\"")
    ; __append(escapeFn( id ))
    ; __append("\">")
    ;  } 
    ; __append("\n                <span class=\"sidebar-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" focusable=\"false\">")
    ; __append( iconPaths[id] )
    ; __append("</svg></span><span class=\"sidebar-item-label\">")
    ; __append(escapeFn( label ))
    ; __append("</span>\n                ")
    ;  if (id === 'partnerships' && metrics.pendingRequests) { 
    ; __append("<small>")
    ; __append(escapeFn( metrics.pendingRequests ))
    ; __append("</small>")
    ;  } 
    ;  if (id === 'field-review' && metrics.pendingSubmissions) { 
    ; __append("<small>")
    ; __append(escapeFn( metrics.pendingSubmissions ))
    ; __append("</small>")
    ;  } 
    ; __append("\n                ")
    ;  if (planned) { 
    ; __append("</span>")
    ;  } else { 
    ; __append("</a>")
    ;  } 
    ; __append("\n            ")
    ;  }); 
    ; __append("\n          </div>\n        ")
    ;  }); 
    ; __append("\n      </nav>\n      <div class=\"sidebar-bottom\"><a href=\"/field\">Open field app ↗</a><a href=\"/\">View public website ↗</a></div>\n    </aside>\n    <main class=\"admin-main\">\n    ")
    ;  if (flash) { 
    ; __append("<p class=\"notice\" role=\"status\">")
    ; __append(escapeFn( flash ))
    ; __append("</p>")
    ;  } 
    ; __append("\n    <section id=\"dashboard\" class=\"admin-section\">\n    <div class=\"admin-heading\"><div><h1>Good to see you, ")
    ; __append(escapeFn( user.name.split(' ')[0] ))
    ; __append(".</h1></div></div>\n    <section class=\"kpi-grid\" aria-label=\"Operational metrics\">\n      <article class=\"kpi-card kpi-pending\"><span>Pending partnership requests</span><strong>")
    ; __append(escapeFn( metrics.pendingRequests ))
    ; __append("</strong></article>\n      <article class=\"kpi-card kpi-pending\"><span>Pending field submissions</span><strong>")
    ; __append(escapeFn( metrics.pendingSubmissions ))
    ; __append("</strong></article>\n      <article class=\"kpi-card kpi-pending\"><span>Pending photo reviews</span><strong>")
    ; __append(escapeFn( metrics.pendingPhotos ))
    ; __append("</strong></article>\n      <article class=\"kpi-card\"><span>Approved public photos</span><strong>")
    ; __append(escapeFn( metrics.approvedPhotos ))
    ; __append("</strong></article>\n      <article class=\"kpi-card\"><span>Active projects</span><strong>")
    ; __append(escapeFn( metrics.activeProjects ))
    ; __append("</strong></article>\n    </section>\n\n      <div class=\"dashboard-queue\">\n        <h2>Needs attention</h2>\n        <a href=\"#partnerships\"><span>Partnership requests awaiting review</span><strong>")
    ; __append(escapeFn( metrics.pendingRequests ))
    ; __append(" →</strong></a>\n        <a href=\"#field-review\"><span>Field submissions awaiting review</span><strong>")
    ; __append(escapeFn( metrics.pendingSubmissions ))
    ; __append(" →</strong></a>\n        <a href=\"#projects\"><span>Active projects</span><strong>")
    ; __append(escapeFn( metrics.activeProjects ))
    ; __append(" →</strong></a>\n      </div>\n    </section>\n\n    <section id=\"projects\" class=\"admin-section\">\n      <div class=\"section-title\"><div><h2>Projects</h2></div></div>\n      <div id=\"project-list-view\">\n        <div class=\"project-filterbar\">\n          <div class=\"project-search\"><label for=\"project-search\">Search projects</label><input id=\"project-search\" type=\"search\" placeholder=\"Project name or number\"></div>\n          <div><label for=\"project-island-filter\">Island</label><select id=\"project-island-filter\"><option value=\"\">All islands</option>")
    ;  islands.forEach(island => { 
    ; __append("<option value=\"")
    ; __append(escapeFn( island.island_name ))
    ; __append("\">")
    ; __append(escapeFn( island.island_name ))
    ; __append("</option>")
    ;  }) 
    ; __append("</select></div>\n          <button type=\"button\" class=\"button button-small button-outline\" id=\"project-clear-filters\">Clear filters</button>\n        </div>\n        <p class=\"project-result-count\" id=\"project-result-count\" aria-live=\"polite\">")
    ; __append(escapeFn( projects.length ))
    ; __append(" projects</p>\n        <div class=\"project-table-wrap\"><table class=\"admin-table\">\n          <thead><tr><th>Project no.</th><th>Project name</th><th>Island</th><th>Assigned workers</th><th>Status</th></tr></thead>\n          <tbody>")
    ;  projects.forEach(project => { 
    ; __append("<tr data-project-row data-project-id=\"")
    ; __append(escapeFn( project.project_id ))
    ; __append("\" data-project-title=\"")
    ; __append(escapeFn( project.project_title ))
    ; __append("\" data-project-island=\"")
    ; __append(escapeFn( project.island_name ))
    ; __append("\"><td class=\"project-number\">#")
    ; __append(escapeFn( project.project_id ))
    ; __append("</td><td><a class=\"project-title-link\" href=\"#projects/")
    ; __append(escapeFn( project.project_id ))
    ; __append("\">")
    ; __append(escapeFn( project.project_title ))
    ; __append("</a></td><td>")
    ; __append(escapeFn( project.island_name ))
    ; __append("</td><td>")
    ; __append(escapeFn( assignments.filter(row => row.project_id === project.project_id).length ))
    ; __append("</td><td><span class=\"status status-approved\">Active</span></td></tr>")
    ;  }) 
    ; __append("</tbody>\n        </table></div>\n        <p id=\"project-empty\" class=\"empty-state\" ")
    ; __append(escapeFn( projects.length ? 'hidden' : '' ))
    ; __append(">No projects match your filters.</p>\n      </div>\n      ")
    ;  projects.forEach(project => { const projectWorkers = workers.filter(worker => assignments.some(row => row.project_id === project.project_id && row.worker_id === worker.worker_id)); 
    ; __append("\n        <article class=\"project-detail\" data-project-detail=\"")
    ; __append(escapeFn( project.project_id ))
    ; __append("\" hidden>\n          <a class=\"project-back\" href=\"#projects\">← All projects</a>\n          <div class=\"project-detail-heading\"><div><p class=\"project-number\">Project #")
    ; __append(escapeFn( project.project_id ))
    ; __append("</p><h2>")
    ; __append(escapeFn( project.project_title ))
    ; __append("</h2></div><span class=\"status status-approved\">Active</span></div>\n          <dl class=\"project-detail-facts\"><div><dt>Island</dt><dd>")
    ; __append(escapeFn( project.island_name ))
    ; __append("</dd></div><div><dt>Assigned workers</dt><dd>")
    ; __append(escapeFn( projectWorkers.length ))
    ; __append("</dd></div></dl>\n          <h3>Assigned workers</h3>\n          ")
    ;  if (projectWorkers.length) { 
    ; __append("<div class=\"project-table-wrap\"><table class=\"admin-table\"><thead><tr><th>Worker ID</th><th>Name</th><th>Island</th><th>Status</th></tr></thead><tbody>")
    ;  projectWorkers.forEach(worker => { 
    ; __append("<tr><td>")
    ; __append(escapeFn( worker.worker_code ))
    ; __append("</td><td>")
    ; __append(escapeFn( worker.worker_name ))
    ; __append("</td><td>")
    ; __append(escapeFn( worker.island_name ))
    ; __append("</td><td><span class=\"status status-")
    ; __append(escapeFn( worker.is_active ? 'approved' : 'rejected' ))
    ; __append("\">")
    ; __append(escapeFn( worker.is_active ? 'Active' : 'Inactive' ))
    ; __append("</span></td></tr>")
    ;  }) 
    ; __append("</tbody></table></div>")
    ;  } else { 
    ; __append("<p class=\"muted\">No workers assigned yet.</p>")
    ;  } 
    ; __append("\n          <a class=\"button button-small button-outline\" href=\"#workers\">Manage worker assignments</a>\n        </article>\n      ")
    ;  }); 
    ; __append("\n    </section>\n\n    <section id=\"partnerships\" class=\"admin-section\">\n      <div class=\"section-title\"><div><h2>Partnership requests</h2></div>\n        <form autocomplete=\"off\" method=\"get\" data-action=\"/admin#partnerships\" class=\"filter-form\"><label for=\"status-filter\">Status</label><select id=\"status-filter\" name=\"status\">\n          ")
    ;  [['pending','Pending'],['accepted','Accepted'],['denied','Denied'],['all','All']].forEach(([v,l]) => { 
    ; __append("<option value=\"")
    ; __append(escapeFn( v ))
    ; __append("\" ")
    ; __append(escapeFn( selectedStatus === v ? 'selected' : '' ))
    ; __append(">")
    ; __append(escapeFn( l ))
    ; __append("</option>")
    ;  }) 
    ; __append("\n        </select></form>\n      </div>\n      ")
    ;  if (!requests.length) { 
    ; __append("\n        <div class=\"empty-state\" role=\"status\">\n          <h3>")
    ; __append(escapeFn( selectedStatus === 'all' ? 'No partnership requests yet' : `No ${selectedStatus} requests right now` ))
    ; __append("</h3>\n          <p>")
    ; __append(escapeFn( selectedStatus === 'pending' ? 'New inquiries will appear here for review.' : 'Try another status filter to find a request.' ))
    ; __append("</p>\n          ")
    ;  if (selectedStatus !== 'all') { 
    ; __append("<a class=\"button button-small button-outline\" href=\"/admin?status=all&amp;review=")
    ; __append(escapeFn( selectedReview ))
    ; __append("#partnerships\">View all requests</a>")
    ;  } 
    ; __append("\n        </div>\n      ")
    ;  } 
    ; __append("\n      <div class=\"request-filters project-filterbar\">\n        <div><label for=\"request-search\">Search inquiries</label><input type=\"search\" id=\"request-search\" placeholder=\"Organization, contact or email\"></div>\n        <div><label for=\"request-type\">Type</label><select id=\"request-type\"><option value=\"\">All types</option>")
    ;  [...new Set(requests.map(r => r.partner_type))].sort().forEach(type => { 
    ; __append("<option value=\"")
    ; __append(escapeFn( type ))
    ; __append("\">")
    ; __append(escapeFn( type ))
    ; __append("</option>")
    ;  }); 
    ; __append("</select></div>\n        <div><label for=\"request-pillar\">Pillar</label><select id=\"request-pillar\"><option value=\"\">All pillars</option>")
    ;  [...new Set(requests.map(r => r.pillar_name || 'Unspecified'))].sort().forEach(pillar => { 
    ; __append("<option value=\"")
    ; __append(escapeFn( pillar ))
    ; __append("\">")
    ; __append(escapeFn( pillar ))
    ; __append("</option>")
    ;  }); 
    ; __append("</select></div>\n      </div>\n      <div class=\"directory-meta\"><p id=\"request-count\" aria-live=\"polite\">")
    ; __append(escapeFn( requests.length ))
    ; __append(" inquiries loaded</p>")
    ;  if (user.role === 'admin') { 
    ; __append("<button class=\"button button-small button-outline\" type=\"button\" id=\"request-export\">Preview CSV</button>")
    ;  } 
    ; __append("</div>\n      <div class=\"request-workspace\">\n        <div class=\"project-table-wrap\"><table class=\"admin-table\"><thead><tr><th>Organization</th><th>Type</th><th>Status</th><th>Received</th></tr></thead><tbody>\n          ")
    ;  requests.forEach(request => { 
    ; __append("<tr data-request-row=\"")
    ; __append(escapeFn( request.request_id ))
    ; __append("\" data-type=\"")
    ; __append(escapeFn( request.partner_type ))
    ; __append("\" data-pillar=\"")
    ; __append(escapeFn( request.pillar_name || 'Unspecified' ))
    ; __append("\" data-search=\"")
    ; __append(escapeFn( [request.organization_name,request.contact_name,request.email].join(' ') ))
    ; __append("\"><td><button type=\"button\" class=\"project-title-link request-open\" data-request-open=\"")
    ; __append(escapeFn( request.request_id ))
    ; __append("\">")
    ; __append(escapeFn( request.organization_name ))
    ; __append("</button><small class=\"directory-secondary\">")
    ; __append(escapeFn( request.contact_name ))
    ; __append("</small></td><td>")
    ; __append(escapeFn( request.partner_type ))
    ; __append("</td><td><span class=\"status status-")
    ; __append(escapeFn( request.request_status ))
    ; __append("\">")
    ; __append(escapeFn( request.request_status ))
    ; __append("</span></td><td>")
    ; __append(escapeFn( fmtDate(request.created_at) ))
    ; __append("</td></tr>")
    ;  }); 
    ; __append("\n        </tbody></table><p id=\"request-no-match\" class=\"muted\" hidden>No matching inquiries.</p></div>\n        <aside class=\"request-side-panel\" aria-label=\"Inquiry details\">\n          <p id=\"request-placeholder\" class=\"muted\">Select an inquiry to view its details.</p>\n          ")
    ;  requests.forEach(request => { 
    ; __append("<article data-request-detail=\"")
    ; __append(escapeFn( request.request_id ))
    ; __append("\" hidden>\n            <div class=\"request-panel-heading\"><h3>")
    ; __append(escapeFn( request.organization_name ))
    ; __append("</h3><button class=\"worker-dialog-close\" type=\"button\" data-request-close aria-label=\"Close inquiry\">×</button></div>\n            <span class=\"status status-")
    ; __append(escapeFn( request.request_status ))
    ; __append("\">")
    ; __append(escapeFn( request.request_status ))
    ; __append("</span>\n            <p class=\"muted\">Request #")
    ; __append(escapeFn( request.request_id ))
    ; __append(" · ")
    ; __append(escapeFn( fmtDate(request.created_at) ))
    ; __append("</p>\n            <p class=\"request-person\">")
    ; __append(escapeFn( request.contact_name ))
    ; __append(" · ")
    ; __append(escapeFn( request.email ))
    ;  if (request.phone) { 
    ; __append(" · ")
    ; __append(escapeFn( request.phone ))
    ;  } 
    ; __append("</p>\n            <p class=\"request-kind\">")
    ; __append(escapeFn( request.partner_type ))
    ; __append(" · ")
    ; __append(escapeFn( request.location ))
    ;  if (request.pillar_name) { 
    ; __append(" · ")
    ; __append(escapeFn( request.pillar_name ))
    ;  } 
    ; __append("</p>\n            <p class=\"request-message\">")
    ; __append(escapeFn( request.message ))
    ; __append("</p>\n            ")
    ;  if (user.role !== 'viewer') { 
    ; __append("\n              <div class=\"draft-tools\">\n                <button type=\"button\" class=\"button button-small button-outline\" data-draft-reply=\"")
    ; __append(escapeFn( request.request_id ))
    ; __append("\">AI draft reply (simulated)</button>\n                <span class=\"draft-source\" id=\"draft-source-")
    ; __append(escapeFn( request.request_id ))
    ; __append("\" aria-live=\"polite\"></span>\n                <textarea id=\"draft-text-")
    ; __append(escapeFn( request.request_id ))
    ; __append("\" rows=\"3\" placeholder=\"Draft only — copy and review before sending.\"></textarea>\n              </div>\n              <form autocomplete=\"off\" method=\"post\" data-action=\"/admin/partnerships/")
    ; __append(escapeFn( request.request_id ))
    ; __append("/status\" class=\"decision-form\">\n                \n                <div class=\"button-row\">\n                  <button class=\"button button-small button-green\" name=\"status\" value=\"accepted\" type=\"submit\">Accept</button>\n                  <button class=\"button button-small button-danger\" name=\"status\" value=\"denied\" type=\"submit\">Deny</button>\n                  ")
    ;  if (request.request_status !== 'pending') { 
    ; __append("<button class=\"button button-small button-outline\" name=\"status\" value=\"pending\" type=\"submit\">Move to pending</button>")
    ;  } 
    ; __append("\n                </div>\n              </form>\n            ")
    ;  } 
    ; __append("\n            <h4>Internal note</h4><p class=\"request-message\">")
    ; __append(escapeFn( request.admin_notes || 'No internal note recorded.' ))
    ; __append("</p>\n            <p class=\"muted\">Contact consent: ")
    ; __append(escapeFn( request.consent_to_contact ? 'Confirmed' : 'Not confirmed' ))
    ; __append("</p>\n            ")
    ;  if (request.supporter_id) { 
    ; __append("<p class=\"muted\">Linked supporter #")
    ; __append(escapeFn( request.supporter_id ))
    ; __append("</p>")
    ;  } 
    ; __append("\n          </article>")
    ;  }); 
    ; __append("\n        </aside>\n      </div>\n    </section>\n\n    <section id=\"field-review\" class=\"admin-section\">\n      <div class=\"section-title\"><div><h2>Field photo review</h2></div>\n        <form autocomplete=\"off\" method=\"get\" data-action=\"/admin#field-review\" class=\"filter-form\"><label for=\"review-filter\">Review status</label><select id=\"review-filter\" name=\"review\">\n          ")
    ;  [['pending','Pending'],['approved','Approved'],['rejected','Rejected'],['all','All']].forEach(([v,l]) => { 
    ; __append("<option value=\"")
    ; __append(escapeFn( v ))
    ; __append("\" ")
    ; __append(escapeFn( selectedReview === v ? 'selected' : '' ))
    ; __append(">")
    ; __append(escapeFn( l ))
    ; __append("</option>")
    ;  }) 
    ; __append("\n        </select></form>\n      </div>\n      ")
    ;  if (!submissions.length) { 
    ; __append("\n        <div class=\"empty-state\" role=\"status\">\n          <h3>")
    ; __append(escapeFn( selectedReview === 'all' ? 'No field records yet' : `No ${selectedReview} records right now` ))
    ; __append("</h3>\n          <p>")
    ; __append(escapeFn( selectedReview === 'pending' ? 'New worker submissions will appear here after they sync.' : 'Try another review filter to find a submission.' ))
    ; __append("</p>\n          ")
    ;  if (selectedReview !== 'all') { 
    ; __append("<a class=\"button button-small button-outline\" href=\"/admin?status=")
    ; __append(escapeFn( selectedStatus ))
    ; __append("&amp;review=all#field-review\">View all records</a>")
    ;  } 
    ; __append("\n        </div>\n      ")
    ;  } 
    ; __append("\n      <div class=\"submission-grid\">\n        ")
    ;  submissions.forEach((submission) => { 
    ; __append("\n          <article class=\"submission-card submission-card-")
    ; __append(escapeFn( submission.review_status ))
    ; __append("\">\n            ")
    ;  if (submission.photos.length) { 
    ; __append("<div class=\"submission-photo-grid\">")
    ;  submission.photos.forEach((photo, photoIndex) => { 
    ; __append("<img class=\"submission-photo\" src=\"")
    ; __append(escapeFn( photo.photo_url ))
    ; __append("\" alt=\"Field photo ")
    ; __append(escapeFn( photoIndex + 1 ))
    ; __append(" submitted for ")
    ; __append(escapeFn( submission.project_title ))
    ; __append("\" loading=\"lazy\">")
    ;  }) 
    ; __append("</div>")
    ;  } 
    ; __append("\n            <div class=\"submission-body\">\n              <div class=\"request-meta\"><span class=\"status status-")
    ; __append(escapeFn( submission.review_status ))
    ; __append("\">")
    ; __append(escapeFn( submission.review_status ))
    ; __append("</span><time>")
    ; __append(escapeFn( fmtDate(submission.submission_date) ))
    ; __append("</time></div>\n              <h3>")
    ; __append(escapeFn( submission.project_title ))
    ; __append("</h3>\n              <p>")
    ; __append(escapeFn( submission.island_name ))
    ; __append(" · ")
    ; __append(escapeFn( submission.worker_name ))
    ; __append(" (")
    ; __append(escapeFn( submission.worker_code ))
    ; __append(")</p>\n              ")
    ;  if (submission.notes) { 
    ; __append("<p>")
    ; __append(escapeFn( submission.notes ))
    ; __append("</p>")
    ;  } 
    ; __append("\n              ")
    ;  const metrics = submission.metrics || {}; 
    ; __append("\n              ")
    ;  [['reporting_month', 'Reporting month'], ['people_served', 'People served'], ['employees', 'Employees'], ['hours_worked', 'Hours worked'], ['monthly_revenue', 'Monthly revenue (SBD)'], ['site', 'Village or site'], ['latitude', 'Latitude'], ['longitude', 'Longitude']].forEach(([key, label]) => { 
    ; __append("\n                ")
    ;  if (metrics[key] != null) { 
    ; __append("<p>")
    ; __append(escapeFn( label ))
    ; __append(": ")
    ; __append(escapeFn( metrics[key] ))
    ; __append("</p>")
    ;  } 
    ; __append("\n              ")
    ;  }); 
    ; __append("\n              ")
    ;  if (submission.photos.length) { 
    ; __append("\n                ")
    ;  submission.photos.forEach((photo, index) => { 
    ; __append("<p class=\"consent-note\">Photo ")
    ; __append(escapeFn( index + 1 ))
    ; __append(": ")
    ; __append(escapeFn( photoConsentLabels[photo.consent_state] ))
    ; __append(" · ")
    ; __append(escapeFn( photo.public_photo_allowed ? 'Public permission' : 'Review only' ))
    ;  if (photo.consented_by) { 
    ; __append(" · Permission from: ")
    ; __append(escapeFn( photo.consented_by ))
    ;  } 
    ;  if (photo.is_minor_in_photo) { 
    ; __append(" · Guardian: ")
    ; __append(escapeFn( photo.guardian_name ))
    ;  } 
    ; __append("</p>")
    ;  }); 
    ; __append("\n              ")
    ;  } 
    ; __append("\n              ")
    ;  if (user.role !== 'viewer') { 
    ; __append("\n                <form autocomplete=\"off\" method=\"post\" data-action=\"/admin/submissions/")
    ; __append(escapeFn( submission.submission_id ))
    ; __append("/review\" class=\"review-actions\">\n                  \n                  ")
    ;  if (submission.photos.every(photo => ['confirmed', 'not_required'].includes(photo.consent_state))) { 
    ; __append("\n                    <button class=\"button button-small button-green\" name=\"decision\" value=\"approved\" type=\"submit\">Approve</button>\n                  ")
    ;  } 
    ; __append("\n                  <button class=\"button button-small button-danger\" name=\"decision\" value=\"rejected\" type=\"submit\">Reject</button>\n                  ")
    ;  if (submission.photos.some(photo => photo.consent_state !== 'withdrawn')) { 
    ; __append("<button class=\"button button-small button-outline\" name=\"decision\" value=\"withdrawn\" type=\"submit\">Withdraw submission photo consent</button>")
    ;  } 
    ; __append("\n                </form>\n              ")
    ;  } 
    ; __append("\n            </div>\n          </article>\n        ")
    ;  }) 
    ; __append("\n      </div>\n    </section>\n\n    <section id=\"workers\" class=\"admin-section\">\n      <div id=\"organization-overview\">\n        <div class=\"section-title\"><h2>Organization</h2>")
    ;  if (user.role !== 'viewer') { 
    ; __append("<button type=\"button\" class=\"button button-small button-outline\" id=\"worker-create-toggle\" aria-haspopup=\"dialog\" aria-controls=\"worker-create-panel\">+ Add worker</button>")
    ;  } 
    ; __append("</div>\n        ")
    ;  if (user.role !== 'viewer') { 
    ; __append("\n          <dialog id=\"worker-create-panel\" class=\"admin-worker-dialog\" aria-labelledby=\"worker-create-title\">\n          <div class=\"worker-dialog-heading\"><h2 id=\"worker-create-title\">Add worker</h2><button type=\"button\" class=\"worker-dialog-close\" data-worker-create-close aria-label=\"Close\">×</button></div>\n          <form autocomplete=\"off\" method=\"post\" data-action=\"/admin/workers\" class=\"worker-create\">\n            \n            <div class=\"form-field\"><label for=\"worker-name\">Worker full name</label><input id=\"worker-name\" name=\"full_name\" required maxlength=\"120\"></div>\n            <div class=\"form-field\"><label for=\"worker-island\">Island</label><select id=\"worker-island\" name=\"island_id\" required>")
    ;  islands.forEach((island) => { 
    ; __append("<option value=\"")
    ; __append(escapeFn( island.island_id ))
    ; __append("\">")
    ; __append(escapeFn( island.island_name ))
    ; __append("</option>")
    ;  }) 
    ; __append("</select></div>\n            <div class=\"worker-dialog-actions\"><button type=\"button\" class=\"button button-outline\" data-worker-create-close>Cancel</button><button class=\"button button-blue\" type=\"submit\">Save worker</button></div>\n          </form>\n          </dialog>\n        ")
    ;  } 
    ; __append("\n        <div class=\"org-tree\">\n          <div class=\"org-root\"><svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"9\" y=\"3\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"3\" y=\"15\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"15\" y=\"15\" width=\"6\" height=\"6\" rx=\"1\"/><path d=\"M12 9v3m-6 3v-3h12v3\"/></svg><strong>Field workers</strong><span>")
    ; __append(escapeFn( workers.length ))
    ; __append(" workers · ")
    ; __append(escapeFn( projects.length ))
    ; __append(" active projects</span></div>\n          ")
    ;  const unassigned = workers.filter(worker => !assignments.some(row => row.worker_id === worker.worker_id && projects.some(project => project.project_id === row.project_id))); 
    ; __append("\n          <div class=\"org-branches\">\n            ")
    ;  [...projects.map(project => ({...project, members: workers.filter(worker => assignments.some(row => row.project_id === project.project_id && row.worker_id === worker.worker_id))})), ...(unassigned.length ? [{project_id:null,project_title:'Unassigned to active projects',island_name:'',members:unassigned}] : [])].forEach(group => { 
    ; __append("\n              <section class=\"org-branch\">\n                <div class=\"org-project\">")
    ;  if (group.project_id != null) { 
    ; __append("<a href=\"#projects/")
    ; __append(escapeFn( group.project_id ))
    ; __append("\">")
    ; __append(escapeFn( group.project_title ))
    ; __append("</a>")
    ;  } else { 
    ; __append("<strong>")
    ; __append(escapeFn( group.project_title ))
    ; __append("</strong>")
    ;  } 
    ; __append("<small>")
    ; __append(escapeFn( group.island_name ? group.island_name + ' · ' : '' ))
    ; __append(escapeFn( group.members.length ))
    ; __append(" ")
    ; __append(escapeFn( group.members.length === 1 ? 'worker' : 'workers' ))
    ; __append("</small></div>\n                <div class=\"org-members\">\n                  ")
    ;  group.members.forEach(worker => { 
    ; __append("<a class=\"org-person\" href=\"#workers/")
    ; __append(escapeFn( worker.worker_id ))
    ; __append("\"><span class=\"org-avatar\" aria-hidden=\"true\">")
    ; __append(escapeFn( worker.worker_name.trim().split(/\s+/).slice(0,2).map(part => part[0]).join('').toUpperCase() ))
    ; __append("</span><span><strong>")
    ; __append(escapeFn( worker.worker_name ))
    ; __append("</strong><small>")
    ; __append(escapeFn( worker.worker_code ))
    ; __append("</small></span><span class=\"org-person-status ")
    ; __append(escapeFn( worker.is_active ? 'is-active' : '' ))
    ; __append("\" title=\"")
    ; __append(escapeFn( worker.is_active ? 'Active' : 'Inactive' ))
    ; __append("\"><span class=\"org-status-text\">")
    ; __append(escapeFn( worker.is_active ? 'Active' : 'Inactive' ))
    ; __append("</span></span></a>")
    ;  }); 
    ; __append("\n                  ")
    ;  if (!group.members.length) { 
    ; __append("<p class=\"org-no-members\">No assigned workers</p>")
    ;  } 
    ; __append("\n                </div>\n              </section>\n            ")
    ;  }); 
    ; __append("\n          </div>\n        </div>\n      </div>\n      ")
    ;  workers.forEach(worker => { const assigned = new Set(assignments.filter(row => row.worker_id === worker.worker_id).map(row => row.project_id)); const assignedProjects = projects.filter(project => assigned.has(project.project_id)); 
    ; __append("\n        <article class=\"worker-detail\" data-worker-detail=\"")
    ; __append(escapeFn( worker.worker_id ))
    ; __append("\" hidden>\n          <a class=\"project-back\" href=\"#workers\">← Organization</a>\n          <div class=\"worker-detail-header\"><span class=\"org-avatar org-avatar-large\" aria-hidden=\"true\">")
    ; __append(escapeFn( worker.worker_name.trim().split(/\s+/).slice(0,2).map(part => part[0]).join('').toUpperCase() ))
    ; __append("</span><div><h2>")
    ; __append(escapeFn( worker.worker_name ))
    ; __append("</h2><span class=\"status status-")
    ; __append(escapeFn( worker.is_active ? 'approved' : 'rejected' ))
    ; __append("\">")
    ; __append(escapeFn( worker.is_active ? 'Active' : 'Inactive' ))
    ; __append("</span></div></div>\n          <dl class=\"project-detail-facts\"><div><dt>Worker ID</dt><dd>")
    ; __append(escapeFn( worker.worker_code ))
    ; __append("</dd></div><div><dt>Island</dt><dd>")
    ; __append(escapeFn( worker.island_name ))
    ; __append("</dd></div>")
    ;  if (worker.access_code) { 
    ; __append("<div><dt>Demo code</dt><dd>")
    ; __append(escapeFn( worker.access_code ))
    ; __append("</dd></div>")
    ;  } 
    ; __append("</dl>\n          <div class=\"worker-assignment-heading\"><h3>Assigned projects</h3>")
    ;  if (user.role !== 'viewer') { 
    ; __append("<button type=\"button\" class=\"button button-small button-outline\" data-worker-edit=\"")
    ; __append(escapeFn( worker.worker_id ))
    ; __append("\" aria-expanded=\"false\" aria-controls=\"worker-edit-")
    ; __append(escapeFn( worker.worker_id ))
    ; __append("\">Edit</button>")
    ;  } 
    ; __append("</div>\n          <div class=\"worker-assigned-list\">")
    ;  assignedProjects.forEach(project => { 
    ; __append("<a href=\"#projects/")
    ; __append(escapeFn( project.project_id ))
    ; __append("\"><strong>")
    ; __append(escapeFn( project.project_title ))
    ; __append("</strong><small>#")
    ; __append(escapeFn( project.project_id ))
    ; __append(" · ")
    ; __append(escapeFn( project.island_name ))
    ; __append("</small></a>")
    ;  }); 
    ;  if (!assignedProjects.length) { 
    ; __append("<p class=\"muted\">No active projects assigned.</p>")
    ;  } 
    ; __append("</div>\n          ")
    ;  if (user.role !== 'viewer') { 
    ; __append("<div class=\"worker-edit-panel\" id=\"worker-edit-")
    ; __append(escapeFn( worker.worker_id ))
    ; __append("\" hidden>\n            <h3>Edit project assignments</h3>\n            <form autocomplete=\"off\" method=\"post\" data-action=\"/admin/workers/")
    ; __append(escapeFn( worker.worker_id ))
    ; __append("/projects\">\n              \n              <div class=\"worker-project-options\">")
    ;  projects.forEach(project => { 
    ; __append("<label class=\"worker-project-option\"><input name=\"project_ids\" type=\"checkbox\" value=\"")
    ; __append(escapeFn( project.project_id ))
    ; __append("\" ")
    ; __append(escapeFn( assigned.has(project.project_id) ? 'checked' : '' ))
    ; __append("><span>")
    ; __append(escapeFn( project.project_title ))
    ; __append("<small>#")
    ; __append(escapeFn( project.project_id ))
    ; __append(" · ")
    ; __append(escapeFn( project.island_name ))
    ; __append("</small></span></label>")
    ;  }); 
    ; __append("</div>\n              <button class=\"button button-small button-blue\" type=\"submit\">Save assignments</button>\n            </form>\n            <form autocomplete=\"off\" method=\"post\" data-action=\"/admin/workers/")
    ; __append(escapeFn( worker.worker_id ))
    ; __append("/toggle\" class=\"worker-status-form\"><input type=\"hidden\" name=\"active\" value=\"")
    ; __append(escapeFn( !worker.is_active ))
    ; __append("\"><button class=\"button button-small button-outline\" type=\"submit\">")
    ; __append(escapeFn( worker.is_active ? 'Deactivate worker' : 'Activate worker' ))
    ; __append("</button></form>\n          </div>")
    ;  } 
    ; __append("\n        </article>\n      ")
    ;  }); 
    ; __append("\n    </section>\n\n    <section id=\"supporters\" class=\"admin-section\">\n      <div class=\"section-title\"><h2>Supporters</h2></div>\n      ")
    ;  const directory = typeof supporters !== 'undefined' && Array.isArray(supporters) ? supporters : null; 
    ; __append("\n      <div class=\"project-filterbar directory-filters\"><div><label for=\"supporter-search\">Search supporters</label><input type=\"search\" id=\"supporter-search\" placeholder=\"Name or organization\" ")
    ; __append(escapeFn( directory ? '' : 'disabled' ))
    ; __append("></div><div><label for=\"supporter-type\">Type</label><select id=\"supporter-type\" ")
    ; __append(escapeFn( directory ? '' : 'disabled' ))
    ; __append("><option value=\"\">All types</option>")
    ;  [...new Set((directory || []).map(row=>row.supporter_type || 'Unspecified'))].sort().forEach(type=>{ 
    ; __append("<option value=\"")
    ; __append(escapeFn( type ))
    ; __append("\">")
    ; __append(escapeFn( type ))
    ; __append("</option>")
    ;  }); 
    ; __append("</select></div></div>\n      <div class=\"project-table-wrap\"><table class=\"admin-table\"><thead><tr><th>Supporter</th><th>Type</th><th>Primary contact</th><th>Projects</th><th>Visibility</th></tr></thead><tbody>\n        ")
    ;  (directory || []).forEach(row => { 
    ; __append("<tr data-supporter-row data-type=\"")
    ; __append(escapeFn( row.supporter_type || 'Unspecified' ))
    ; __append("\" data-search=\"")
    ; __append(escapeFn( row.supporter_name ))
    ; __append("\"><td>")
    ; __append(escapeFn( row.supporter_name ))
    ; __append("</td><td>")
    ; __append(escapeFn( row.supporter_type || 'Unspecified' ))
    ; __append("</td><td>")
    ; __append(escapeFn( row.primary_contact || '—' ))
    ; __append("</td><td>")
    ; __append(escapeFn( row.project_count ?? '—' ))
    ; __append("</td><td>")
    ; __append(escapeFn( row.is_public ? 'Public' : 'Private' ))
    ; __append("</td></tr>")
    ;  }); 
    ; __append("\n      </tbody></table></div>\n      ")
    ;  if (!directory) { 
    ; __append("<p class=\"empty-state\">The supporter directory was not connected in the academic project. No inquiry records are presented as permanent supporters.</p>")
    ;  } else if (!directory.length) { 
    ; __append("<p class=\"empty-state\">No supporters yet.</p>")
    ;  } 
    ; __append("\n    </section>\n\n    <section id=\"cms\" class=\"admin-section\">\n      <div class=\"section-title\"><h2>Site management</h2></div>\n      <h3>Public projects</h3><p class=\"muted\">View active projects currently shown on the public website. Editing and publishing require backend integration.</p>\n      <div class=\"project-table-wrap\"><table class=\"admin-table\"><thead><tr><th>Project no.</th><th>Project name</th><th>Island</th><th>Status</th></tr></thead><tbody>")
    ;  projects.forEach(project => { 
    ; __append("<tr><td>#")
    ; __append(escapeFn( project.project_id ))
    ; __append("</td><td><a class=\"project-title-link\" href=\"#projects/")
    ; __append(escapeFn( project.project_id ))
    ; __append("\">")
    ; __append(escapeFn( project.project_title ))
    ; __append("</a></td><td>")
    ; __append(escapeFn( project.island_name ))
    ; __append("</td><td><span class=\"status status-approved\">Active</span></td></tr>")
    ;  }); 
    ; __append("</tbody></table></div>\n      <h3 class=\"cms-secondary-heading\">Other website content</h3>\n      <div class=\"cms-planned-list\">")
    ;  ['General pages','Business profiles','Stories','Drafts & version history'].forEach(label=>{ 
    ; __append("<div><strong>")
    ; __append(escapeFn( label ))
    ; __append("</strong><span class=\"muted\">Not connected</span></div>")
    ;  }); 
    ; __append("</div>\n    </section>\n\n    <section id=\"consent\" class=\"admin-section\">\n      <div class=\"section-title\"><h2>Consent management</h2><a class=\"button button-small button-outline\" href=\"/admin?status=")
    ; __append(escapeFn( selectedStatus ))
    ; __append("&amp;review=all#consent\">Load all review statuses</a></div>\n      <p class=\"muted\">Each row shows consent and publication permission for one photo. Showing ")
    ; __append(escapeFn( selectedReview ))
    ; __append(" submissions (up to 200).</p>\n      <div class=\"project-filterbar directory-filters\"><div><label for=\"consent-search\">Search records</label><input type=\"search\" id=\"consent-search\" placeholder=\"Project, worker or consent provider\"></div><div><label for=\"consent-filter\">Consent state</label><select id=\"consent-filter\"><option value=\"\">All consent states</option>")
    ;  Object.entries(photoConsentLabels).forEach(([state, label]) => { 
    ; __append("<option value=\"")
    ; __append(escapeFn( state ))
    ; __append("\">")
    ; __append(escapeFn( label ))
    ; __append("</option>")
    ;  }); 
    ; __append("</select></div></div>\n      <div class=\"project-table-wrap\"><table class=\"admin-table\"><thead><tr><th>Submission</th><th>Project / Worker</th><th>Photo</th><th>Consent provider / Guardian</th><th>Consent</th><th>Permission</th><th>Review</th></tr></thead><tbody>\n        ")
    ;  submissions.forEach(row => { row.photos.forEach((photo, index) => { 
    ; __append("\n          <tr data-consent-row data-photo-id=\"")
    ; __append(escapeFn( photo.photo_id ))
    ; __append("\" data-type=\"")
    ; __append(escapeFn( photo.consent_state ))
    ; __append("\" data-search=\"")
    ; __append(escapeFn( [row.project_title, row.worker_name, photo.consented_by, photo.guardian_name].filter(Boolean).join(' ') ))
    ; __append("\">\n            <td>#")
    ; __append(escapeFn( row.submission_id ))
    ; __append("<small class=\"directory-secondary\">")
    ; __append(escapeFn( fmtDate(row.submission_date) ))
    ; __append("</small></td>\n            <td><strong>")
    ; __append(escapeFn( row.project_title ))
    ; __append("</strong><small class=\"directory-secondary\">")
    ; __append(escapeFn( row.worker_name ))
    ; __append("</small></td>\n            <td>")
    ; __append(escapeFn( index + 1 ))
    ; __append(" of ")
    ; __append(escapeFn( row.photos.length ))
    ; __append("</td>\n            <td>")
    ; __append(escapeFn( photo.consented_by || '—' ))
    ;  if (photo.is_minor_in_photo) { 
    ; __append("<small class=\"directory-secondary\">Guardian: ")
    ; __append(escapeFn( photo.guardian_name || 'Not recorded' ))
    ; __append("</small>")
    ;  } 
    ; __append("</td>\n            <td>")
    ; __append(escapeFn( photoConsentLabels[photo.consent_state] ))
    ; __append("</td>\n            <td>")
    ; __append(escapeFn( photo.public_photo_allowed ? 'Public permission' : 'Review only' ))
    ; __append("</td>\n            <td><span class=\"status status-")
    ; __append(escapeFn( row.review_status ))
    ; __append("\">")
    ; __append(escapeFn( row.review_status ))
    ; __append("</span></td>\n          </tr>\n        ")
    ;  }); }); 
    ; __append("\n      </tbody></table></div>\n      ")
    ;  if (!submissions.some(row=>row.photos.length)) { 
    ; __append("<p class=\"empty-state\">No photo consent records in this review selection.</p>")
    ;  } 
    ; __append("\n      <p><a class=\"project-title-link\" href=\"#field-review\">Open field submissions to review or withdraw consent →</a></p>\n    </section>\n\n    <section id=\"audit\" class=\"admin-section\">\n      <div class=\"section-title\"><div><h2>Recent audit activity</h2></div></div>\n      <div class=\"audit-list\">")
    ;  auditRows.forEach((row) => { 
    ; __append("<p><strong>")
    ; __append(escapeFn( row.action ))
    ; __append("</strong> · ")
    ; __append(escapeFn( row.target_table ))
    ; __append(" #")
    ; __append(escapeFn( row.target_id ))
    ; __append(" · ")
    ; __append(escapeFn( row.full_name || 'Admin' ))
    ; __append(" · ")
    ; __append(escapeFn( fmtDateTime(row.created_at) ))
    ; __append("</p>")
    ;  }) 
    ; __append("</div>\n    </section>\n  </main>\n  </div>\n  \n\n\n")
  }
  return __output;

};
