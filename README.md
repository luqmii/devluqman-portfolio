# DevLuqman — Personal Portfolio Website

A modern, production-ready developer portfolio website for **Muhammad Luqman (DevLuqman)**, a Full-Stack Web Developer from Pakistan with **1+ year of hands-on web development experience**.

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

---

## Key Features

- **Custom Dark & Gold Editorial Design**: Crafted around `#080A0D` obsidian black, `#11151B` glass cards, `#F5B91B` gold accents, and high-contrast typography.
- **Complete Portfolio Sections**:
  - **Hero**: Freelance availability indicator, `1+ Year of Web Development Experience` highlight, workspace visual, and primary CTAs.
  - **Featured Projects & Dedicated Case Studies (`/projects` & `/projects/[slug]`)**: Showcases **AIRFIX** (personal project with live deployment), **SERVA**, **SIDR CHALETS** (including an interactive Arabic RTL / English LTR preview), **CLEARNEST**, and **SHAHZEB GOLD GYM** — honestly labeled without fabricated client claims.
  - **About Me & 1+ Year Hands-on Experience**: Highlights core capabilities across frontend, React/Next.js, TypeScript, APIs, dashboards, booking workflows, and SQLite.
  - **Technical Skills**: Frontend and Backend/Tools cards with recognizable technology icons.
  - **Services, 5-Step Process & My Development Approach**: Business-oriented service offerings and engineering values.
  - **Working Contact System (`/api/contact`)**: Validated inquiry form supporting **Resend** or **SMTP (Nodemailer)** with rate limiting, honeypot protection, and honest fallback links to WhatsApp and Email when server mail credentials are not configured.
- **SEO & Accessibility**: Metadata, Open Graph image generation (`/opengraph-image`), SVG favicon (`/icon.svg`), `sitemap.xml`, `robots.txt`, semantic landmarks, keyboard navigation, and reduced-motion support.

---

## Project Structure

```text
devluqman-portfolio/
├── public/
│   ├── images/              # Hero workspace visual
│   ├── projects/            # Atmospheric project showcase imagery
│   └── icons/
├── src/
│   ├── app/
│   │   ├── api/contact/     # Contact inquiry API route (Resend / SMTP)
│   │   ├── projects/        # Projects directory & [slug] case study pages
│   │   ├── icon.svg         # Custom DL favicon
│   │   ├── opengraph-image.tsx
│   │   ├── robots.ts
│   │   ├── sitemap.ts
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/          # Navbar, Footer, Logo, ContactForm, ProjectVisual, etc.
│   ├── sections/            # Page sections (Hero, Projects, About, Experience, etc.)
│   ├── data/                # Structured content & project definitions
│   ├── lib/                 # Input validation and email transport helpers
│   └── types/               # Shared TypeScript interfaces
├── .env.example             # Environment variable template
└── package.json
```

---

## Local Setup

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Configure environment variables**:

   Copy `.env.example` to `.env.local`:

   ```bash
   cp .env.example .env.local
   ```

   To enable automated email delivery from the contact form (`POST /api/contact`), provide **either** a Resend API key **or** SMTP credentials:

   **Option A — Resend (recommended on Vercel):**
   ```env
   RESEND_API_KEY=re_your_api_key
   RESEND_FROM_EMAIL=DevLuqman Portfolio <onboarding@resend.dev>
   CONTACT_TO_EMAIL=dolphinkhan698@gmail.com
   ```

   **Option B — Gmail / Standard SMTP (Nodemailer):**
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=465
   SMTP_USER=dolphinkhan698@gmail.com
   SMTP_PASS=your_16_character_app_password
   SMTP_FROM=dolphinkhan698@gmail.com
   CONTACT_TO_EMAIL=dolphinkhan698@gmail.com
   ```

   > **Note:** If neither `RESEND_API_KEY` nor `SMTP_*` variables are set, `/api/contact` returns HTTP `503` (`EMAIL_NOT_CONFIGURED`) and does not fake a successful submission. The form will honestly notify the visitor and provide pre-filled **WhatsApp** and **Email (`mailto:`)** buttons.

3. **Run the development server**:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Build & Verification

Run type-checking, linting, and production build locally before deploying:

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

---

## Deploying to Vercel

1. Push the `devluqman-portfolio` repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Add environment variables in **Project Settings -> Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL` (your deployed domain, e.g. `https://devluqman-portfolio.vercel.app`)
   - `CONTACT_TO_EMAIL=dolphinkhan698@gmail.com`
   - Either `RESEND_API_KEY` (+ optional `RESEND_FROM_EMAIL`) **or** `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`
4. Click **Deploy**. Vercel automatically handles Next.js App Router builds, image optimization, and serverless API routes.
