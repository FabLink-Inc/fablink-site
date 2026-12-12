/* FabLink forms (Claude 2026-12-12): the site's contact / "Get Started" forms used to send to Eversite's server
   (/_/b/<block>/submit). This sends them to a form service that emails sales@fablink.com instead;
   the address is kept at the service, never in the page.
   Set FL_FORMS.key once the service account exists (Matt's OK). Until then the form says it isn't connected. */
(function () {
  var FL_FORMS = {
    service: 'https://api.web3forms.com/submit',   // free plan: 250 emails a month, address hidden behind the key
    key: '5b7d9878-0817-468b-b8ac-cceb237002a3',    // Web3Forms form "fablink.com website forms" (sales@fablink.com account), public key
    subject: 'New website inquiry - fablink.com',
    thanks: 'Thank you! Your message was sent. A member of our team will be in touch shortly.'
  };
  function labelOf(k) { return ({ name: 'Name', email: 'Email', phone: 'Phone', company: 'Company', interested: 'Interested in', comments: 'Comments' })[k] || k; }
  function install() {
    if (!window.forge || forge.__flForms) return false;
    var original = forge.blockCallback;
    forge.blockCallback = function (block, action, callbackFunc) {
      if (action !== 'submit') return original.apply(this, arguments);
      // run the block's own code with a fake "uri" and catch its axios.post, then send to the form service instead
      var realPost = window.axios.post;
      window.axios.post = function (uri, data) {
        window.axios.post = realPost;
        if (!FL_FORMS.key) {
          alert('Preview only: this form is not connected yet, so nothing was sent.');
          return Promise.resolve({ data: null });   // no fake success (that would also count a Google Ads/Analytics conversion)
        }
        var src = data instanceof FormData ? Object.fromEntries(data.entries()) : (data || {});
        // Same subject + "New Form Submission" words as Eversite's emails: Zendesk's "Sales Team Asignement to Matt From
        // Fablink.com" trigger looks for those words and sends the ticket to the Sales group (Claude 2026-12-12).
        var who = (src.name || src.company || src.email || 'website visitor');
        var out = { access_key: FL_FORMS.key, subject: 'Fablink Inquiry: ' + who, from_name: 'FabLink', 'New Form Submission': 'fablink.com website form', page: location.href };
        for (var k in src) {
          if (/^(g-recaptcha-response|userId|pageId|requestPath)$/.test(k) || src[k] === null || src[k] === '') continue;
          out[labelOf(k)] = Array.isArray(src[k]) ? src[k].join(', ') : src[k];
        }
        if (src.email) out.replyto = src.email;
        return fetch(FL_FORMS.service, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(out) })
          .then(function (r) { return r.json(); })
          .then(function (j) {
            if (j && j.success) return { data: { message: FL_FORMS.thanks } };
            return { data: null };   // the page then shows its own "please use another method" error
          })
          .catch(function () { return { data: null }; });
      };
      try { return callbackFunc.apply({ id: block.id, action: action, uri: '/fl-form', requestPath: location.pathname }); }
      finally { window.axios.post = realPost; }
    };
    forge.__flForms = true;
    return true;
  }
  if (!install()) { var n = 0, t = setInterval(function () { if (install() || ++n > 40) clearInterval(t); }, 250); }

  // Newsletter box (footer): a page script cancels the plain form post, so nothing ever reached MailChimp.
  // Catch the submit first, check the address, then send the form ourselves (form.submit() skips that script).
  // MailChimp opens its own "almost finished / confirm" page in a new tab, as its embedded forms always do.
  window.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f || f.id !== 'mc-embedded-subscribe-form') return;
    e.preventDefault(); e.stopImmediatePropagation();
    var email = (f.EMAIL && f.EMAIL.value || '').trim();
    var msg = f.querySelector('.fl-nl-msg');
    if (!msg) { msg = document.createElement('div'); msg.className = 'fl-nl-msg'; msg.style.cssText = 'margin-top:8px;font-size:14px;line-height:1.4;color:#fff'; f.appendChild(msg); }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.textContent = 'Please enter a valid email address.'; return; }
    var honey = f.querySelector('input[name^="b_"]');
    if (honey && honey.value) return;   // bot trap filled in: drop it quietly
    f.EMAIL.value = email;
    HTMLFormElement.prototype.submit.call(f);
    msg.textContent = 'Thank you! Please finish in the MailChimp window that opened.';
  }, true);
})();
