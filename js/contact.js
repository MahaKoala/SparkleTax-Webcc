/* js/contact.js — Anti-bot obfuscated mailto handler */

/**
 * Opens the user's email client with a pre-filled subject line.
 * The email address is assembled at runtime to defeat spam scrapers —
 * it is never present as a plain string in HTML source.
 */
function openContact(subject) {
  const u = 'ask';
  const d = ['sparkletax', 'com'].join('.');
  const s = subject || 'Tax\u0020Inquiry\u0020\u2014\u0020Sparkle\u0020Tax\u0020Advisory';
  window.location.href = 'mail\u0074o:' + u + '@' + d + '?subject=' + encodeURIComponent(s);
}

// Wire all elements with data-contact attribute on DOMContentLoaded
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-contact]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      openContact(el.dataset.contactSubject || null);
    });
  });
});
