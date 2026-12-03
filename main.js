/* MD Sweets Bakers & Nimko — interactions: mobile menu, scroll-spy, accordion, lightbox, counters, reveal. */
(function () {
  "use strict";

  /* ---- mobile menu (instant toggle, no transition) ---- */
  var toggle = document.querySelector("[data-menu-toggle]");
  var menu = document.querySelector("[data-mobile-menu]");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.hasAttribute("hidden");
      if (open) {
        menu.removeAttribute("hidden");
        toggle.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-label", "Close menu");
      } else {
        menu.setAttribute("hidden", "");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      }
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.setAttribute("hidden", "");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  /* ---- scroll-spy ---- */
  var navLinks = document.querySelectorAll(".site-nav a");
  var sections = ["mithai", "board", "bakers", "shaadi", "gallery", "visit"]
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        navLinks.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === "#" + id);
        });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---- FAQ accordion ---- */
  document.querySelectorAll(".acc-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var panel = btn.parentElement.querySelector(".acc-panel");
      var expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      if (expanded) panel.setAttribute("hidden", "");
      else panel.removeAttribute("hidden");
    });
  });

  /* ---- lightbox ---- */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCap = document.getElementById("lightbox-cap");
  var closeBtn = lightbox ? lightbox.querySelector(".lightbox-close") : null;
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.setAttribute("hidden", "");
    lightboxImg.removeAttribute("src");
    document.body.style.overflow = "";
  }
  document.querySelectorAll(".gallery-item").forEach(function (item) {
    item.addEventListener("click", function () {
      if (!lightbox) return;
      lightboxImg.src = item.getAttribute("data-full");
      lightboxImg.alt = item.getAttribute("data-alt") || "";
      lightboxCap.textContent = item.querySelector("span").textContent;
      lightbox.removeAttribute("hidden");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    });
  });
  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (lightbox) lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
  });

  /* ---- animated counters (real numbers only) ---- */
  var counted = false;
  var counter = document.querySelector("[data-count]");
  if (counter && "IntersectionObserver" in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting || counted) return;
        counted = true;
        var target = parseInt(counter.getAttribute("data-count"), 10);
        var start = null;
        var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduce) { counter.textContent = target.toLocaleString("en-US"); return; }
        function tick(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / 1200, 1);
          counter.textContent = Math.round(target * p).toLocaleString("en-US");
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        co.disconnect();
      });
    }, { threshold: 0.5 });
    co.observe(counter);
  }

  /* ---- reveal on scroll (with safety timer: everything shows even if IO never fires) ---- */
  var revealEls = document.querySelectorAll(".section-head, .name-card, .board-card, .theme, .step, .bakers-photo, .shaadi-photo, .gallery-item, .visit-card");
  revealEls.forEach(function (el) { el.classList.add("reveal"); });
  function revealAll() {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          ro.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealEls.forEach(function (el) { ro.observe(el); });
    setTimeout(revealAll, 1500);
  } else {
    revealAll();
  }
})();
