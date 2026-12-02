<div align="center">

# Sana | سَنا

**A bilingual website for a multi-specialty medical complex.**
Dentistry, orthodontics, implants and dermatology under one roof, in Arabic (RTL) and English.

[**Live demo →**](https://sanaclinics.vercel.app/ar) &nbsp;|&nbsp; [English](https://sanaclinics.vercel.app/en) &nbsp;|&nbsp; [العربية](https://sanaclinics.vercel.app/ar)

![Next.js](https://img.shields.io/badge/Next.js-16-000?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=000)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=fff)
![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=fff)
![i18n](https://img.shields.io/badge/i18n-AR%20%7C%20EN-158C9B)

</div>

---

## Overview

Sana is a concept site for a medical complex in Saudi Arabia. The goal was a calm, trustworthy feel that matches how patients actually choose a clinic: see the doctor, understand the treatment, book without friction.

Every clinic has its own page with its own visual story, so a visitor learns what a treatment does instead of reading a list.

## Highlights

- **Fully bilingual.** Arabic (RTL) and English (LTR) with `next-intl`, localized routes, metadata and sitemap.
- **Four clinic pages**, each built from one shared template: hero, doctor, treatment types, steps, results, suitability, FAQ and booking.
- **Interactive scenes** per clinic, for example before/after style comparisons, treatment explainers and animated step flows.
- **Scroll motion** with GSAP, Motion and Lenis: reveals, parallax, split text, counters and a progress bar, all kept light.
- **Booking flow and contact form** with a custom select and clear validation states.
- **SEO ready.** Per-locale titles and descriptions, Open Graph image, `robots` and `sitemap`.
- **Responsive.** Desktop side navigation for treatments, mobile cards and a sticky mobile action bar.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home: hero, departments, why Sana, team, booking flow, testimonials, FAQ |
| `/clinics/dentistry` | General and restorative dentistry |
| `/clinics/braces` | Orthodontics and aligners |
| `/clinics/implants` | Guided implant surgery |
| `/clinics/dermatology` | Medical dermatology and hair care |
| `/about` | Story, pillars and the four Sana standards |
| `/contact` | Contact details and booking form |
| `/privacy` | Privacy policy |

All routes exist under `/ar` and `/en`.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| i18n | next-intl |
| Motion | GSAP, Motion, Lenis |
| Icons | lucide-react |
| Hosting | Vercel |

## Project structure

```
app/[locale]/      Routes (home, clinics, about, contact, privacy)
components/
  home/            Home sections
  clinics/         Shared clinic template and per-clinic sections
    scenes/        Interactive visual experiences
  motion/          Reveal, parallax, counters and other motion helpers
data/clinics/      Content config for each clinic
messages/          ar.json and en.json translations
i18n/              Routing and request config
public/images/     Photography and illustrations
```

## Getting started

Requires Node.js 20 or newer.

```bash
git clone https://github.com/abdlah-hlmy/sana.git
cd sana
npm install
npm run dev
```

Open `http://localhost:3000`. Other scripts:

```bash
npm run build   # production build
npm run start   # serve the build
npm run lint    # type check
```

## Notes

This is a design and front-end concept. Phone numbers, WhatsApp number, doctor names and testimonials are placeholders and must be replaced before real use.

## Author

Built by **Abdullah Helmy**, web developer from Egypt.
[GitHub](https://github.com/abdlah-hlmy) · [LinkedIn](https://www.linkedin.com/in/abdlah-hlmy-640324256) · [Portfolio](https://abdullah-helmy.vercel.app/)

---

<div dir="rtl">

## نبذة بالعربي

**سَنا** موقع لمجمع عيادات طبي متعدد التخصصات: أسنان، تقويم، زراعة وجلدية. يعمل بالعربية (RTL) والإنجليزية، وكل عيادة لها صفحة بتجارب بصرية وأنيميشن خاص بها. مبني بـ Next.js وTypeScript وTailwind.

</div>
