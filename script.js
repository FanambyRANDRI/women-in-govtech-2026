(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- As-Is / To-Be journey toggle ---------- */
  var stages = {
    asis: [
      { icon: "📢", title: "Awareness", mark: "Word of mouth only", text: "No formal notification system. Some eligible citizens never hear the programme exists." },
      { icon: "📝", title: "Registration", mark: "Queues, errors, duplicates", text: "Paper forms at a community desk. Handwriting errors and duplicate enrolments go undetected." },
      { icon: "✅", title: "Eligibility", mark: "Manual check, days of delay", text: "NRC cross-checked by hand against exclusion lists at the Local Authority office." },
      { icon: "👷", title: "Attendance", mark: "Ghost workers, falsified sheets", text: "Paper sign-in at the worksite, with no geolocation to confirm anyone was really there." },
      { icon: "💸", title: "Payment", mark: "Weeks of delay, cash, no receipt", text: "Expenditure returns are physically carried to the council. Cash is handed over with no audit trail." },
      { icon: "⚠️", title: "Grievance", mark: "In person only, complaints lost", text: "No digital channel exists. Raising an issue means another trip, with no tracking." }
    ],
    tobe: [
      { icon: "📲", title: "Notification", mark: "Proactive SMS in Bemba", text: "System-triggered SMS/USSD outreach straight from Social Registry data, in local languages." },
      { icon: "📱", title: "Registration", mark: "One-time tablet enrolment", text: "OpenG2P tablet registration with MOSIP biometric capture and automatic deduplication." },
      { icon: "⚡", title: "Eligibility", mark: "Instant GSB cross-check", text: "Automated verification against PBMS and the Social Registry — confirmation sent by SMS." },
      { icon: "🔏", title: "Attendance", mark: "Fingerprint + GPS", text: "Biometric check-in via ODK Collect, offline-capable and auto-syncing when connectivity returns." },
      { icon: "📊", title: "Payment", mark: "K600 within 48 hours", text: "Auto-generated payroll approved by a finance officer, then disbursed via G2P Bridge to mobile money." },
      { icon: "💬", title: "Grievance", mark: "USSD *123#, tracked", text: "Automatic case number, SMS status updates, and a feedback loop feeding the next enrolment cycle." }
    ]
  };

  var track = document.getElementById("journeyTrack");
  var toggle = document.getElementById("journeySwitch");
  var note = document.getElementById("journeyNote");
  var labelAsis = document.getElementById("labelAsis");
  var labelTobe = document.getElementById("labelTobe");

  var notes = {
    asis: "Six stages, as Bwalya experiences them today — paper forms, physical travel, no visibility.",
    tobe: "The same six stages, redesigned as a digital pipeline — proactive, traceable, and fast."
  };

  function renderJourney(state) {
    if (!track) return;
    var data = stages[state];
    track.innerHTML = "";
    track.classList.toggle("tobe", state === "tobe");
    data.forEach(function (s) {
      var el = document.createElement("div");
      el.className = "jstage";
      el.innerHTML =
        '<div class="jstage-icon">' + s.icon + '</div>' +
        '<div class="jstage-title">' + s.title + '</div>' +
        '<div class="jstage-mark">' + s.mark + '</div>' +
        '<div class="jstage-text">' + s.text + '</div>';
      track.appendChild(el);
    });
    if (note) note.textContent = notes[state];
    if (labelAsis && labelTobe) {
      labelAsis.classList.toggle("on", state === "asis");
      labelTobe.classList.toggle("on", state === "tobe");
    }
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = toggle.getAttribute("data-state") === "asis" ? "tobe" : "asis";
      toggle.setAttribute("data-state", next);
      toggle.setAttribute("aria-checked", next === "tobe" ? "true" : "false");
      renderJourney(next);
    });
    toggle.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle.click();
      }
    });
  }

  /* ---------- Scroll-spy on act nav ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".actnav-list a"));
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  function updateActiveNav() {
    var pos = window.scrollY + 120;
    var current = sections[0];
    sections.forEach(function (sec) {
      if (sec.offsetTop <= pos) current = sec;
    });
    navLinks.forEach(function (a) {
      var target = document.querySelector(a.getAttribute("href"));
      a.classList.toggle("active", target === current);
    });
  }
  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  /* ---------- Reveal on scroll ----------
     Content is visible by default (see .reveal in styles.css). Only once we know
     IntersectionObserver works do we opt into the animated hide/show, so a slow
     or failed script load never leaves sections invisible. */
  var revealEls = document.querySelectorAll(".reveal");
  if (!reduceMotion && "IntersectionObserver" in window && revealEls.length) {
    document.body.classList.add("js-reveal");
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -20px 0px" }
    );
    revealEls.forEach(function (el) {
      // Anything already in view at load (e.g. the hero stat strip) should just be visible.
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) {
        el.classList.add("in");
      } else {
        io.observe(el);
      }
    });
    // Safety net: guarantee every section is visible shortly after load even if a
    // browser quirk (print view, instant full-page capture, etc.) never fires the
    // observer for off-screen elements.
    setTimeout(function () {
      revealEls.forEach(function (el) { el.classList.add("in"); });
      io.disconnect();
    }, 1800);
  }
})();
