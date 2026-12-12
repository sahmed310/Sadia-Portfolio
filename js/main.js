// ===== EDIT YOUR LINKS HERE =====
// Paste your real links between the quotes. Empty links show a small message instead.
var LINKS = {
  github: "",        // example: "https://github.com/yourusername"
  linkedin: "",      // example: "https://www.linkedin.com/in/yourname"
  herwayRepo: "",    // GitHub repository of HerWay
  herwayDemo: "",    // live website of HerWay (needs the backend to be hosted)
  lifewiseRepo: "",
  lifewiseDemo: ""
};
var EMAIL = "ahmedsadia310@gmail.com";
// ================================

var toastEl = document.getElementById("toast");
var toastTimer;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 3000);
}

// Fill links from the LINKS list above
document.querySelectorAll("[data-link]").forEach(function (a) {
  var url = LINKS[a.dataset.link];
  if (url) {
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  } else {
    a.classList.add("is-empty");
    a.addEventListener("click", function (e) {
      e.preventDefault();
      toast("This link has not been added yet.");
    });
  }
});

// Mobile menu
var menuBtn = document.getElementById("menuBtn");
var menu = document.getElementById("menu");
function setMenu(open) {
  menu.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
menuBtn.addEventListener("click", function () { setMenu(!menu.classList.contains("open")); });
menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

// Navbar background after scrolling
var nav = document.getElementById("nav");
function onScroll() { nav.classList.toggle("scrolled", window.scrollY > 20); }
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Highlight the current section in the menu
var links = {};
menu.querySelectorAll("a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
if ("IntersectionObserver" in window) {
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        Object.keys(links).forEach(function (k) { links[k].classList.remove("active"); });
        var id = en.target.id === "resume" ? "achievements" : en.target.id;
        if (links[id]) links[id].classList.add("active");
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach(function (s) { spy.observe(s); });

  // Reveal on scroll
  var rev = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); rev.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (el) { rev.observe(el); });
} else {
  document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
}

// Typing text
var typed = document.getElementById("typed");
var roles = JSON.parse(typed.dataset.roles);
var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduce) {
  typed.textContent = roles[0];
} else {
  var r = 0, c = 0, deleting = false;
  (function tick() {
    var word = roles[r];
    typed.textContent = word.slice(0, c);
    var delay = deleting ? 45 : 90;
    if (!deleting && c === word.length) { deleting = true; delay = 1500; }
    else if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; delay = 400; }
    else { c += deleting ? -1 : 1; }
    setTimeout(tick, delay);
  })();
}

// Light that follows the mouse on cards
document.addEventListener("mousemove", function (e) {
  var card = e.target.closest && e.target.closest(".glass");
  if (!card) return;
  var box = card.getBoundingClientRect();
  card.style.setProperty("--mx", (e.clientX - box.left) + "px");
  card.style.setProperty("--my", (e.clientY - box.top) + "px");
});

// Project detail windows
document.querySelectorAll("[data-open]").forEach(function (b) {
  b.addEventListener("click", function () { document.getElementById(b.dataset.open).showModal(); });
});
document.querySelectorAll("dialog").forEach(function (d) {
  d.querySelector("[data-close]").addEventListener("click", function () { d.close(); });
  d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
});

// Achievement filter
var filterBtns = document.querySelectorAll("[data-filter]");
filterBtns.forEach(function (b) {
  b.addEventListener("click", function () {
    filterBtns.forEach(function (x) { x.classList.remove("on"); });
    b.classList.add("on");
    document.querySelectorAll(".ach").forEach(function (card) {
      card.hidden = !(b.dataset.filter === "all" || card.dataset.cat === b.dataset.filter);
    });
  });
});

// Copy email
document.getElementById("copyMail").addEventListener("click", function () {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(EMAIL).then(function () { toast("Email address copied."); }, function () { toast(EMAIL); });
  } else { toast(EMAIL); }
});

// Contact form opens the email app
document.getElementById("form").addEventListener("submit", function (e) {
  e.preventDefault();
  var f = this.elements;
  var name = f.name.value.trim(), mail = f.email.value.trim(), msg = f.message.value.trim();
  var err = document.getElementById("formErr");
  if (!name || !mail || !msg) { err.textContent = "Please fill in your name, email and message."; return; }
  if (mail.indexOf("@") < 1) { err.textContent = "Please enter a valid email address."; return; }
  err.textContent = "";
  var body = msg + "\n\nFrom: " + name + " (" + mail + ")";
  window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Portfolio message from " + name) + "&body=" + encodeURIComponent(body);
  toast("Opening your email app...");
});

document.getElementById("year").textContent = new Date().getFullYear();
