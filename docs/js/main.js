/* ==========================================================================
   Beth Campbell Doula Care — main.js
   Progressive enhancements: sticky header, mobile nav, reveal animations,
   checklist persistence, and a mailto-based contact form.
   ========================================================================== */

(function () {
  "use strict";

  window.__ttReady = true;

  var body = document.body;
  var header = document.getElementById("siteHeader");
  var nav = document.getElementById("mainNav");
  var toggle = document.querySelector(".nav-toggle");
  var mq = window.matchMedia("(max-width: 960px)");
  var open = false;

  /* ---------- Sticky header ---------- */
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile navigation ---------- */
  var firstNavLink = nav ? nav.querySelector("a") : null;

  function setNav(shouldOpen) {
    if (!nav || !toggle) return;
    open = shouldOpen;
    body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (mq.matches) nav.inert = !open;
    if (open && firstNavLink) {
      window.setTimeout(function () { firstNavLink.focus(); }, 260);
    }
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNav(!open);
      if (!open) toggle.focus();
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a") && mq.matches) setNav(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && open) {
        setNav(false);
        toggle.focus();
      }
      if (event.key !== "Tab" || !open) return;
      var focusable = nav.querySelectorAll("a, button");
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    function syncNavMode() {
      if (!mq.matches) {
        body.classList.remove("nav-open");
        open = false;
        nav.inert = false;
        toggle.setAttribute("aria-expanded", "false");
      } else if (!open) {
        nav.inert = true;
      }
    }
    syncNavMode();
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", syncNavMode);
    } else if (typeof mq.addListener === "function") {
      mq.addListener(syncNavMode);
    }
  }

  /* ---------- Current page in navigation ---------- */
  var here = window.location.pathname.split("/").pop() || "index.html";
  var navLinks = document.querySelectorAll(".nav-list a");
  navLinks.forEach(function (link) {
    var href = link.getAttribute("href");
    if (href === here) link.setAttribute("aria-current", "page");
  });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealEls.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Current year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Contact form (mailto fallback for a static site) ---------- */
  var form = document.querySelector("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;

      var data = new FormData(form);
      var name = String(data.get("name") || "").trim();
      var email = String(data.get("email") || "").trim();
      var phone = String(data.get("phone") || "").trim();
      var due = String(data.get("due") || "").trim();
      var service = String(data.get("service") || "").trim();
      var message = String(data.get("message") || "").trim();

      var subject = "Doula inquiry — " + (name || "new client");
      var bodyLines = [
        "Name: " + name,
        "Email: " + email,
        "Phone: " + phone,
        "Due date / baby's age: " + due,
        "Interested in: " + service,
        "",
        message
      ];
      var mailto =
        "mailto:hello@doula.boats?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(bodyLines.join("\n"));

      var success = form.querySelector("[data-form-success]");
      if (success) {
        success.textContent =
          "Thank you, " + (name || "friend") +
          ". Your email app is opening with your message — send it whenever you're ready. If it doesn't open, write to hello@doula.boats directly.";
        success.classList.add("is-visible");
      }
      window.location.href = mailto;
    });
  }
})();
