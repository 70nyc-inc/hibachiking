(function () {
  var nav = document.querySelector("nav.nav");
  if (!nav) return;

  var overlay =
    document.body.classList.contains("home") ||
    document.body.classList.contains("dallas-page") ||
    document.body.classList.contains("site-city-design");

  function sync() {
    if (!overlay) {
      nav.classList.add("is-scrolled");
      return;
    }
    nav.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  sync();
  window.addEventListener("scroll", sync, { passive: true });

  var icons = {
    Instagram:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.9c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.9.1s-3.6 0-4.9-.1c-3.2-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9C2.4 3.9 4 2.3 7.1 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.1 0-3.5 0-4.7.1-2.4.1-3.5 1.2-3.6 3.6-.1 1.2-.1 1.6-.1 4.7s0 3.5.1 4.7c.1 2.4 1.2 3.5 3.6 3.6 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c2.4-.1 3.5-1.2 3.6-3.6.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-2.4-1.2-3.5-3.6-3.6-1.2-.1-1.6-.1-4.7-.1zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8zm0 1.8a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2zm5.1-2.1a1.1 1.1 0 1 1 0 2.3 1.1 1.1 0 0 1 0-2.3z"/></svg>',
    Facebook:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 8.5V6.8c0-.7.5-1 1.1-1H17V3h-2.2C12.2 3 11 4.6 11 6.9v1.6H9v2.8h2V21h3.2v-9.7h2.3l.4-2.8h-2.4z"/></svg>',
    TikTok:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 3c.4 2.4 1.8 4 4.2 4.3v2.5c-1.5 0-2.8-.5-4-1.3v6.6c0 3.3-2.6 5.9-5.9 5.9S2.9 18.4 2.9 15.1s2.6-5.9 5.9-5.9c.3 0 .6 0 .9.1v2.7c-.3-.1-.6-.1-.9-.1-1.8 0-3.2 1.4-3.2 3.2s1.4 3.2 3.2 3.2 3.2-1.4 3.2-3.2V3h2.5z"/></svg>',
  };

  nav.querySelectorAll(".nav-socials a").forEach(function (link) {
    var label = link.getAttribute("aria-label") || "";
    if (icons[label]) link.innerHTML = icons[label];
  });
})();
