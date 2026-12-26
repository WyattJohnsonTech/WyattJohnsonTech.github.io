# Wyatt Johnson — Portfolio & Resume

Static portfolio and technical resume for Wyatt Johnson, Infrastructure & Automation Engineer in Hickory, NC.

Live site: https://wyattjohnsontech.github.io/

## Structure

- `src/data.json` — Single source of truth for profile copy, navigation, social links, experience, education, skills, metrics, and portfolio projects.
- `scripts/build.mjs` — Zero-dependency Node.js static site generator producing `dist/`.
- `static/` — Images, favicon, `Wyatt_Johnson_Resume.pdf`, and `js/site.js`.
- `.github/workflows/pages.yml` — Automated GitHub Actions build and deploy to GitHub Pages on every push to `main`.

## Local Build

```bash
npm run build
```

Output is generated in `dist/`.
