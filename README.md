# Komboxr — Official Website & Legal Pages (GitHub Pages)

> **Current Status:** `PRIVATE` repository — visible **only to you** (`chrisbss1`) while you prepare the launch, replace the placeholders below, and add your final screenshots.

This static website (zero build dependencies, zero cookies, zero third-party scripts/fonts, 100% bot-readable HTML for Google Play, Android Health Connect & Apple App Store reviewers) mirrors Komboxr's Obsidian / Crimson Material 3 palette in **English (root default)** and **French (`/fr/`)**.

---

## 1. Placeholders to Replace Before Publishing

Search & replace these **6 tokens** across all `.html` files before going public *(and when the Google Play Store listing is live, turn the `<span class="btn btn--primary btn--soon">` in `index.html` / `fr/index.html` into an `<a class="btn btn--primary" href="https://play.google.com/store/apps/details?id=com.komboxr.app">`)*.

| Token | Example Replacement | Used in |
| :--- | :--- | :--- |
| `{{PUBLISHER_NAME}}` | `Your Name` or `Komboxr Studio` | All 8 HTML pages |
| `{{SUPPORT_EMAIL}}` | `support@komboxr.app` | `privacy.html`, `terms.html`, `support.html` (EN + FR) |
| `{{GOVERNING_COUNTRY_EN}}` | `France` | `terms.html` |
| `{{GOVERNING_COUNTRY_FR}}` | `français` | `fr/terms.html` |
| `{{LAST_UPDATED_EN}}` | `May 2026` | `privacy.html`, `terms.html` |
| `{{LAST_UPDATED_FR}}` | `Mai 2026` | `fr/privacy.html`, `fr/terms.html` |

### Quick 5-Second Replacement (PowerShell, inside a local clone)

```powershell
$replacements = @{
  "{{PUBLISHER_NAME}}"       = "Votre Nom ou Raison Sociale"
  "{{SUPPORT_EMAIL}}"        = "support@komboxr.app"
  "{{GOVERNING_COUNTRY_EN}}" = "France"
  "{{GOVERNING_COUNTRY_FR}}" = "français"
  "{{LAST_UPDATED_EN}}"      = "May 2026"
  "{{LAST_UPDATED_FR}}"      = "Mai 2026"
}

Get-ChildItem -Recurse -Filter *.html | ForEach-Object {
  $content = Get-Content $_.FullName -Raw -Encoding UTF8
  foreach ($k in $replacements.Keys) {
    $content = $content.Replace($k, $replacements[$k])
  }
  Set-Content $_.FullName -Value $content -Encoding UTF8 -NoNewline
}
```

---

## 2. Preview Locally (While Keeping the Repo Private)

1. Clone this private repo on your PC:
   ```bash
   git clone https://github.com/chrisbss1/komboxr-web.git
   ```
2. Double-click `index.html` (or `fr/index.html`) — all CSS, SVGs, icons, and links use relative paths so everything works offline immediately.
3. Optional: drop real app screenshots into `assets/screenshots/` (see `assets/screenshots/README.md`).

---

## 3. Going Live on Launch Day (2 Clicks — Free HTTPS)

Once your placeholders are updated and you are ready to submit Komboxr to Google Play / Health Connect:

1. **Make this website repo public** *(your Android source repo `chrisbss1/komboxr` remains 100% PRIVATE)*:
   - Go to **Settings → General → Danger Zone → Change repository visibility → Make public**.
2. **Enable GitHub Pages:**
   - Go to **Settings → Pages → Build and deployment → Source: `Deploy from a branch` → Branch: `main` / `/ (root)` → Save**.
3. Wait ~60 seconds. Your live HTTPS URLs will be:
   - **Landing Page (EN):** `https://chrisbss1.github.io/komboxr-web/`
   - **Landing Page (FR):** `https://chrisbss1.github.io/komboxr-web/fr/`
   - **Privacy Policy (Google Play + Health Connect + App Store):** `https://chrisbss1.github.io/komboxr-web/privacy.html`
   - **Terms & Subscriptions EULA (Paywall + App Store):** `https://chrisbss1.github.io/komboxr-web/terms.html`
   - **Support & Data Deletion URL:** `https://chrisbss1.github.io/komboxr-web/support.html`

*(Optional Custom Domain: add a `CNAME` file containing `komboxr.app` at repo root, point your domain DNS to GitHub Pages, and check **Enforce HTTPS** in Settings → Pages.)*
