/* Progressive enhancement for Komboxr M3 Expressive site:
   1. Dark / Light theme switch (defaults to Obsidian Dark, zero cookies)
   2. Authentic interactive ActiveWorkoutScreen preview (phase switcher,
      refresh combo, toggle 3D avatar with ring resize, speed 0.5x/0.75x/1.0x,
      and Pause/Resume toggle mirroring ActiveWorkoutScreen.kt) */
(function () {
  var root = document.documentElement;
  var saved = null;
  try {
    saved = window.localStorage.getItem("komboxr_theme");
  } catch (e) {}

  if (saved === "light" || saved === "dark") {
    root.setAttribute("data-theme", saved);
  } else {
    root.setAttribute("data-theme", "dark");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.querySelector("[data-theme-toggle]");
    if (toggle) {
      var syncToggle = function () {
        var isLight = root.getAttribute("data-theme") === "light";
        toggle.setAttribute("aria-pressed", String(isLight));
      };
      syncToggle();
      toggle.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
        root.setAttribute("data-theme", next);
        try {
          window.localStorage.setItem("komboxr_theme", next);
        } catch (e) {}
        syncToggle();
      });
    }

    var screen = document.querySelector("[data-aw-screen]");
    if (!screen) return;

    var isFr = (root.lang || "").toLowerCase().indexOf("fr") === 0;
    var phasePill = screen.querySelector("[data-aw-phase-pill]");
    var timeEl = screen.querySelector("[data-aw-time]");
    var comboEl = screen.querySelector("[data-aw-combo]");
    var captionEl = screen.querySelector("[data-aw-caption]");
    var pauseBtn = screen.querySelector("[data-aw-pause]");
    var pauseLabel = screen.querySelector("[data-aw-pause-label]");
    var refreshBtn = screen.querySelector("[data-aw-refresh]");
    var avatarBtn = screen.querySelector("[data-aw-avatar-toggle]");
    var speedBtn = screen.querySelector("[data-aw-speed]");
    var phaseBtns = document.querySelectorAll("[data-phase-btn]");

    var combos = isFr
      ? [
          { text: "Jab - Esquive ext. - Crochet gauche (corps) - Low Kick droit", cap: "3/4 \u00b7 Crochet gauche (corps)" },
          { text: "Jab doubl\u00e9 - Direct droit - Crochet gauche - Pivot ext\u00e9rieur", cap: "2/4 \u00b7 Direct droit" },
          { text: "Feinte de jab - Cross - Crochet gauche - Genou droit", cap: "4/4 \u00b7 Genou droit" }
        ]
      : [
          { text: "Jab - Outside Slip - Lead Hook (Body) - Rear Low Kick", cap: "3/4 \u00b7 Lead Hook (Body)" },
          { text: "Double Jab - Cross - Lead Hook - Outside Pivot", cap: "2/4 \u00b7 Cross" },
          { text: "Jab Feint - Cross - Lead Hook - Rear Knee", cap: "4/4 \u00b7 Rear Knee" }
        ];

    var phases = isFr
      ? {
          work: { pill: "ROUND EN COURS", time: "02:14" },
          rest: { pill: "REPOS", time: "00:45" },
          warning: { pill: "ROUND EN COURS", time: "00:08" }
        }
      : {
          work: { pill: "ROUND ACTIVE", time: "02:14" },
          rest: { pill: "REST", time: "00:45" },
          warning: { pill: "ROUND ACTIVE", time: "00:08" }
        };

    var currentPhase = "work";
    var isPaused = false;
    var comboIdx = 0;
    var speeds = ["0.5\u00d7", "0.75\u00d7", "1.0\u00d7"];
    var speedIdx = 0;

    function renderPhaseHeader() {
      var info = phases[currentPhase] || phases.work;
      if (phasePill) {
        if (isPaused) {
          phasePill.textContent = (isFr ? "EN PAUSE \u2022 " : "PAUSED \u2022 ") + info.pill;
        } else {
          phasePill.textContent = info.pill;
        }
      }
      if (timeEl) timeEl.textContent = info.time;
      if (pauseLabel) {
        pauseLabel.textContent = isPaused
          ? (isFr ? "Reprendre" : "Resume")
          : "Pause";
      }
      if (pauseBtn) pauseBtn.setAttribute("aria-pressed", String(isPaused));
    }

    phaseBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = btn.getAttribute("data-phase-btn");
        if (!phases[next]) return;
        currentPhase = next;
        isPaused = false;
        screen.setAttribute("data-phase", currentPhase);
        screen.setAttribute("data-paused", "false");
        phaseBtns.forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        renderPhaseHeader();
      });
    });

    if (pauseBtn) {
      pauseBtn.addEventListener("click", function () {
        isPaused = !isPaused;
        screen.setAttribute("data-paused", String(isPaused));
        renderPhaseHeader();
      });
    }

    if (refreshBtn) {
      refreshBtn.addEventListener("click", function () {
        comboIdx = (comboIdx + 1) % combos.length;
        if (comboEl) comboEl.textContent = combos[comboIdx].text;
        if (captionEl) captionEl.textContent = combos[comboIdx].cap;
      });
    }

    if (avatarBtn) {
      avatarBtn.addEventListener("click", function () {
        var visible = screen.getAttribute("data-avatar") !== "false";
        var next = !visible;
        screen.setAttribute("data-avatar", String(next));
        avatarBtn.setAttribute("aria-pressed", String(next));
        avatarBtn.classList.toggle("aw-icon-btn--active", next);
      });
    }

    if (speedBtn) {
      speedBtn.addEventListener("click", function () {
        speedIdx = (speedIdx + 1) % speeds.length;
        speedBtn.textContent = speeds[speedIdx];
        speedBtn.classList.toggle("aw-mini-pill--active", speedIdx !== 0);
      });
    }
  });
})();
