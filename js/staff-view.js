// Generated from the original layout by portfolio-build.cjs
const staffView = function anonymous(locals, escapeFn, include, rethrow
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
    ; __append("\n  <header class=\"admin-topbar\">\n    <a class=\"brand\" href=\"/admin\"><img src=\"brand/srca-inline.svg\" alt=\"\" width=\"36\" height=\"36\"><span>SR&amp;C <b>Admin</b></span></a>\n    <a class=\"button button-light\" href=\"/admin\">Back to dashboard</a>\n  </header>\n  <main class=\"admin-main\">\n    <div class=\"admin-heading\"><h1>Staff accounts</h1></div>\n    ")
    ;  if (error) { 
    ; __append("<p class=\"alert\" role=\"alert\">")
    ; __append(escapeFn( error ))
    ; __append("</p>")
    ;  } 
    ; __append("\n    <section class=\"admin-section\">\n      <h2>Create staff account</h2><p>Simulated access and MFA. Use fictional details only.</p>\n      <form autocomplete=\"off\" method=\"post\" data-action=\"/admin/staff\" class=\"worker-create\">\n        \n        <div class=\"form-field\"><label for=\"staff-name\">Full name</label><input id=\"staff-name\" name=\"full_name\" maxlength=\"120\" required></div>\n        <div class=\"form-field\"><label for=\"staff-email\">Email</label><input id=\"staff-email\" name=\"email\" type=\"email\" maxlength=\"255\" required></div>\n        <div class=\"form-field\"><label for=\"staff-role\">Role</label><select id=\"staff-role\" name=\"role\">")
    ;  for (const role of [...roles].reverse()) { 
    ; __append("<option>")
    ; __append(escapeFn( role ))
    ; __append("</option>")
    ;  } 
    ; __append("</select></div>\n        <button class=\"button button-blue\" type=\"submit\">Create account</button>\n      </form>\n    </section>\n    <section class=\"admin-section\">\n      <h2>Existing staff</h2>\n      ")
    ;  for (const account of accounts) { 
    ; __append("\n        <article class=\"section-title\">\n          <div><h3>")
    ; __append(escapeFn( account.full_name ))
    ; __append("</h3><p>")
    ; __append(escapeFn( account.email ))
    ; __append(" · ")
    ; __append(escapeFn( account.role ))
    ; __append(" · ")
    ; __append(escapeFn( account.is_active ? 'Active' : 'Inactive' ))
    ; __append("</p>\n          <p class=\"muted\">")
    ; __append(escapeFn( account.must_change_password ? (temporaryPasswordExpired(account) ? 'Temporary password expired' : 'Password change pending') : (account.mfa_enabled ? 'MFA enrolled' : 'MFA enrollment pending') ))
    ; __append("</p></div>\n          ")
    ;  if (account.admin_id !== user.id) { 
    ; __append("\n            <div class=\"review-actions\">\n              <form autocomplete=\"off\" method=\"post\" data-action=\"/admin/staff/")
    ; __append(escapeFn( account.admin_id ))
    ; __append("/role\">\n                \n                <select name=\"role\" aria-label=\"Role for ")
    ; __append(escapeFn( account.full_name ))
    ; __append("\">")
    ;  for (const role of roles) { 
    ; __append("<option value=\"")
    ; __append(escapeFn( role ))
    ; __append("\" ")
    ; __append(escapeFn( account.role === role ? 'selected' : '' ))
    ; __append(">")
    ; __append(escapeFn( role ))
    ; __append("</option>")
    ;  } 
    ; __append("</select>\n                <button class=\"button button-small button-outline\" type=\"submit\">Update role</button>\n              </form>\n              <form autocomplete=\"off\" method=\"post\" data-action=\"/admin/staff/")
    ; __append(escapeFn( account.admin_id ))
    ; __append("/status\">\n                \n                <button class=\"button button-small ")
    ; __append(escapeFn( account.is_active ? 'button-danger' : 'button-outline' ))
    ; __append("\" name=\"status\" value=\"")
    ; __append(escapeFn( account.is_active ? 'inactive' : 'active' ))
    ; __append("\" type=\"submit\">")
    ; __append(escapeFn( account.is_active ? 'Deactivate' : 'Reactivate' ))
    ; __append("</button>\n              </form>\n              ")
    ;  if (account.is_active && account.must_change_password) { 
    ; __append("\n                <form autocomplete=\"off\" method=\"post\" data-action=\"/admin/staff/")
    ; __append(escapeFn( account.admin_id ))
    ; __append("/reset-temporary-password\">\n                  \n                  <button class=\"button button-small button-outline\" type=\"submit\">Reset temporary password</button>\n                </form>\n              ")
    ;  } 
    ; __append("\n            </div>\n          ")
    ;  } 
    ; __append("\n        </article>\n      ")
    ;  } 
    ; __append("\n    </section>\n  </main>\n\n\n")
  }
  return __output;

};
