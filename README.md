# DiMo — Official Web Landing Page & Local Central Vietnam Hub (`@dimo.vivu`)

> **"No one pays to be listed on DiMo."**
> Web-to-App marketing funnel, multilingual SEO City Guides (`/hue`, `/hoi-an`, `/da-nang` in `EN · VI · FR`), interactive web demos (*Route Thread + Rain Swap* & *Free Vietnamese Order Cards*), and App Store Guideline 3.1.2 / 5.1.2(i) Legal & Support pages (`/privacy`, `/terms`, `/support`).

- **Web Repository:** `https://github.com/DiMo-Local-Central-VietNam/dimo-landing-page.git`
- **Mobile App Repository (separate):** `https://github.com/Bachhoang2001/dimo-travel-app.git`
- **Official Landing Page (Marketing URL):** `https://dimo-local-central-vietnam.github.io/dimo-landing-page/`
- **Privacy Policy URL:** `https://dimo-local-central-vietnam.github.io/dimo-landing-page/privacy/`
- **Terms of Service URL:** `https://dimo-local-central-vietnam.github.io/dimo-landing-page/terms/`
- **Support URL:** `https://dimo-local-central-vietnam.github.io/dimo-landing-page/support/`
- **Official Support Email:** `dimo.vivu.support@gmail.com`

---

## Architecture (`Next.js 15 Static Export + Tailwind v4 + Feature-Sliced Design`)

```text
src/
├── app/         # Next.js App Router (/, /[city], /privacy, /terms, /support, sitemap, robots)
├── views/       # FSD Pages layer (home, city-guide, legal, support)
├── widgets/     # FSD Widgets (glass-navbar, hero-showcase, interactive-tools-section, cities-editorial-strip, pricing-section, night-cta-and-footer)
├── features/    # FSD Features (preferences EN/VI/FR + dark mode, route-playground, order-card-playground, early-access-modal)
├── entities/    # FSD Entities (route-stop, dish-order, city-guide)
└── shared/      # FSD Shared (1:1 DiMo design tokens, i18n, custom vector UI primitives)
```

## Local Development & Verification

```bash
pnpm install
pnpm run dev        # http://localhost:3000
pnpm run typecheck  # TypeScript strict check
pnpm run lint       # ESLint check
pnpm run test       # Vitest domain & brand guardrail tests
pnpm run build      # Generates static export in ./out
```

## Free Deployment on GitHub Pages (Automatic via GitHub Actions)

1. Push `main` branch to `https://github.com/DiMo-Local-Central-VietNam/dimo-landing-page.git`.
2. On GitHub, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. `.github/workflows/deploy.yml` automatically injects `NEXT_PUBLIC_BASE_PATH` (`/dimo-landing-page`, or `/` if you attach a custom domain later), runs `typecheck` + `vitest` + `next build`, and publishes `./out` to `https://dimo-local-central-vietnam.github.io/dimo-landing-page/`.
