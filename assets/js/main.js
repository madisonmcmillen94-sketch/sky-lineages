// Sky Lineages: theme toggle, mobile nav, signup/contact/buy placeholders.
(function(){
  "use strict";
  // Theme toggle
  var root = document.documentElement;
  var toggle = document.querySelector("[data-theme-toggle]");
  function setTheme(t){
    root.setAttribute("data-theme", t);
    try { localStorage.setItem("sky-theme", t); } catch (e) {}
    if (toggle) {
      toggle.textContent = t === "dark" ? "\u2600" : "\u263E";
      toggle.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
      toggle.setAttribute("title", t === "dark" ? "Light mode" : "Dark mode");
    }
  }
  if (toggle) {
    toggle.addEventListener("click", function(){
      setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
    setTheme(root.getAttribute("data-theme") || "light");
  }
  // Mobile nav
  var navBtn = document.querySelector("[data-nav-toggle]");
  var nav = document.getElementById("site-nav");
  if (navBtn && nav) {
    navBtn.addEventListener("click", function(){
      var open = nav.classList.toggle("open");
      navBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  // Signup forms: post to MailerLite in a hidden iframe so the visitor stays
  // on the page. MailerLite has double opt-in on, so the note asks them to
  // confirm through the email it sends.
  document.querySelectorAll("form[data-ml-form]").forEach(function(form){
    form.addEventListener("submit", function(){
      var frame = form.parentElement.querySelector("iframe.ml-frame");
      var note = form.querySelector(".form-note");
      if (!frame) return;
      frame.addEventListener("load", function onLoad(){
        frame.removeEventListener("load", onLoad);
        if (note) {
          note.textContent = "You\u2019re almost in \u2014 check your inbox and click the confirmation link to get your free body chart and start the course.";
          note.classList.add("ok");
        }
      });
    });
  });
  // Contact form: not connected yet.
  document.querySelectorAll("form[data-form]").forEach(function(form){
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var note = form.querySelector(".form-note");
      if (note) {
        note.textContent = "This form isn\u2019t connected yet, so your message wasn\u2019t sent. Please check back soon.";
        note.classList.add("ok");
      }
    });
  });
  // Buy buttons: checkout not connected yet.
  document.querySelectorAll("[data-buy]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var note = btn.parentElement.querySelector(".buy-note");
      if (note) note.textContent = "Checkout isn\u2019t connected yet \u2014 check back soon.";
    });
  });
})();
