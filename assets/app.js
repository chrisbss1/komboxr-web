/* Progressive enhancement for Komboxr M3 Expressive site:
   1. Interactive WORK / REST / 30s FINISH preview on the hero phone card
   2. Interactive Annual (-50%) / Monthly billing selector on the Komboxr Pro card */
(function () {
  var root = document.documentElement;

  document.addEventListener("DOMContentLoaded", function () {
    var isFr = (root.lang || "").toLowerCase().indexOf("fr") === 0;

    // 1. Hero Interactive Phone Preview
    var screen = document.querySelector("[data-phone-screen]");
    if (screen) {
      var buttons = screen.querySelectorAll("[data-phase-btn]");
      var tagEl = screen.querySelector("[data-phase-tag]");
      var timeEl = screen.querySelector("[data-phase-time]");
      var labelEl = screen.querySelector("[data-combo-label]");
      var stepsEl = screen.querySelector("[data-combo-steps]");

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
    }

    // 2. Pro Card Billing Period Switch (Annual -50% default | Monthly)
    var proCard = document.querySelector("[data-pro-card]");
    if (proCard) {
      var billingBtns = proCard.querySelectorAll("[data-billing-btn]");
      var amountEl = proCard.querySelector("[data-pro-amount]");
      var unitEl = proCard.querySelector("[data-pro-unit]");
      var subEl = proCard.querySelector("[data-pro-sub]");
      var badgeEl = proCard.querySelector("[data-pro-badge]");

      var plans = isFr
        ? {
            annual: {
              badge: "Meilleure offre \u2022 -50 %",
              amount: "29,99 \u20ac",
              unit: "/ an",
              sub: "Essai gratuit 7 jours inclus (~2,50 \u20ac/mois)"
            },
            monthly: {
              badge: "Flexible \u2022 Sans engagement",
              amount: "4,99 \u20ac",
              unit: "/ mois",
              sub: "Id\u00e9al pour une pr\u00e9pa combat courte \u2022 Annulable \u00e0 tout moment"
            }
          }
        : {
            annual: {
              badge: "Best Value \u2022 Save 50%",
              amount: "29.99 \u20ac",
              unit: "/ year",
              sub: "Includes a 7-day free trial (~2.50 \u20ac/mo)"
            },
            monthly: {
              badge: "Flexible \u2022 No commitment",
              amount: "4.99 \u20ac",
              unit: "/ month",
              sub: "Great for short fight camps \u2022 Cancel anytime"
            }
          };

      billingBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var period = btn.getAttribute("data-billing-btn");
          var data = plans[period];
          if (!data) return;

          billingBtns.forEach(function (b) {
            b.setAttribute("aria-pressed", String(b === btn));
          });
          if (badgeEl) badgeEl.textContent = data.badge;
          if (amountEl) amountEl.textContent = data.amount;
          if (unitEl) unitEl.textContent = data.unit;
          if (subEl) subEl.textContent = data.sub;
        });
      });
    }
  });
})();
