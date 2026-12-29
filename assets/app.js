/* Progressive enhancement for Komboxr M3 Expressive site:
   Interactive WORK / REST / 30s FINISH preview on the hero phone card */
(function () {
  var root = document.documentElement;

  document.addEventListener("DOMContentLoaded", function () {
    var screen = document.querySelector("[data-phone-screen]");
    if (!screen) return;

    var buttons = screen.querySelectorAll("[data-phase-btn]");
    var tagEl = screen.querySelector("[data-phase-tag]");
    var timeEl = screen.querySelector("[data-phase-time]");
    var labelEl = screen.querySelector("[data-combo-label]");
    var stepsEl = screen.querySelector("[data-combo-steps]");
    var isFr = (root.lang || "").toLowerCase().indexOf("fr") === 0;

    var states = isFr
      ? {
          work: {
            tag: "ROUND ACTIF",
            time: "02:14",
            label: "Focus : Prise d\u2019angle + Travail au corps",
            steps: [
              ["Jab", false],
              ["Esquive ext.", true],
              ["Crochet avant (corps)", true],
              ["Pas & Pivot", true],
              ["Low Kick arri\u00e8re", false]
            ]
          },
          rest: {
            tag: "R\u00c9CUP\u00c9RATION",
            time: "00:45",
            label: "Prochain round : Garde haute & Respiration",
            steps: [
              ["R\u00e9cup\u00e9ration active", true],
              ["Aper\u00e7u 3D disponible", false],
              ["Pr\u00eat pour Round 3", false]
            ]
          },
          finish: {
            tag: "30 SEC FINISH",
            time: "00:18",
            label: "Cadence Progressive : Acc\u00e9l\u00e9ration finale",
            steps: [
              ["Jab doubl\u00e9", false],
              ["Cross", false],
              ["Crochet avant", true],
              ["Genou arri\u00e8re", true]
            ]
          }
        }
      : {
          work: {
            tag: "ACTIVE ROUND",
            time: "02:14",
            label: "Focus: Angle Search + Body Work",
            steps: [
              ["Jab", false],
              ["Outside Slip", true],
              ["Lead Hook (Body)", true],
              ["Step & Pivot", true],
              ["Rear Low Kick", false]
            ]
          },
          rest: {
            tag: "RECOVERY",
            time: "00:45",
            label: "Next round: Shake out & breathe",
            steps: [
              ["Active Recovery", true],
              ["3D Preview Ready", false],
              ["Round 3 Up Next", false]
            ]
          },
          finish: {
            tag: "30s FINISH",
            time: "00:18",
            label: "Progressive Cadence: Final sprint",
            steps: [
              ["Double Jab", false],
              ["Cross", false],
              ["Lead Hook", true],
              ["Rear Knee", true]
            ]
          }
        };

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var phase = btn.getAttribute("data-phase-btn");
        var data = states[phase];
        if (!data) return;

        screen.setAttribute("data-phase", phase);
        buttons.forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        if (tagEl) tagEl.textContent = data.tag;
        if (timeEl) timeEl.textContent = data.time;
        if (labelEl) labelEl.textContent = data.label;
        if (stepsEl) {
          stepsEl.textContent = "";
          data.steps.forEach(function (item) {
            var li = document.createElement("li");
            li.textContent = item[0];
            if (item[1]) li.className = "is-focus";
            stepsEl.appendChild(li);
          });
        }
      });
    });
  });
})();
