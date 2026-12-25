# Octupus Science Academy — Washim Website

A modern, responsive, SEO-ready React + TypeScript + Tailwind CSS website for **Octupus Science Academy, Washim, Maharashtra** (MHT-CET, JEE Main & Advanced, and NEET UG preparation).

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** icons

## Commands

```bash
# Install dependencies
bun install

# Start development server
bun run dev

# Type check
bun run typecheck

# Build for production
bun run build

# Preview production build
bun run preview
```

## Updating Academy Content (Single Source of Truth)

All editable academy details live in `src/data/academy.ts`:

- **Contact info & social profile links** (`ACADEMY_INFO`)
- **Course duration, eligibility, batch timings, fees** (`COURSES`)
- **Verified student results** (`RESULT_SLOTS` — replace placeholders only after confirming genuine results and consent)
- **Faculty profiles** (`FACULTY_SLOTS` — replace placeholders with verified names, qualifications, experience, and photos)
- **Student & parent testimonials** (`TESTIMONIAL_SLOTS` — replace sample slots with genuine reviews only)
- **Campus gallery photos** (`GALLERY_SLOTS` — replace placeholder slots with actual Washim campus photographs)

## Enquiry Form Backend Configuration

The admission enquiry form, course modal enquiry form, and quick contact form share `src/components/EnquiryForm.tsx` and `src/lib/enquiryService.ts`.

- **No backend configured (default):** The site transparently informs visitors that online database storage is not connected yet and provides a pre-filled **WhatsApp Enquiry fallback** sent to `+91 77092 04476`. It never displays a fake success message.
- **Connecting a backend:** Copy `.env.example` to `.env` and set:
  ```env
  VITE_ENQUIRY_API_URL=https://your-api.example.com/api/enquiries
  ```
  The endpoint receives a `POST` request with JSON payload:
  `{ studentName, parentName, mobile, email, course, currentClass, message, source, submittedAt }`
  and should return HTTP `2xx` upon storing the submission securely.

## SEO Deployment Checklist

Before publishing live:
1. Replace `https://www.octupusscienceacademy.example` in `index.html`, `public/robots.txt`, and `public/sitemap.xml` with the academy's verified live domain.
2. Add verified academy photos, results, faculty credentials, and genuine testimonials in `src/data/academy.ts`.
3. Confirm spelling consistency between **"Octupus"** (used as requested) and **"Octopus"** (folder name) before final domain/brand launch.
