"use strict";var inputs=document.querySelectorAll("form input");inputs.forEach(function(e){var t=document.createElement("label");t.className="field-label",t.htmlFor=e.id,t.textContent=e.name.charAt(0).toUpperCase()+e.name.slice(1),e.placeholder=e.name.charAt(0).toUpperCase()+e.name.slice(1),e.parentElement.prepend(t)});
//# sourceMappingURL=js_task_fix_form_DOM.39b6c757.js.map
