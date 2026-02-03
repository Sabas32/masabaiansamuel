# Masaba Ian Samuel - Portfolio

Premium personal portfolio built with Next.js App Router, focused on frontend craft, design-to-code execution, and product-ready UI quality.

## Live Positioning

- **Name:** Masaba Ian Samuel
- **Role:** COO & Head Frontend Developer + UI/Design Personnel
- **Company:** Tak Kinship
- **Core message:** "I can create what I see" - pixel-perfect recreation with practical UX improvements.

## Tech Stack

- Next.js 16 (App Router, JavaScript)
- React 19
- Tailwind CSS v4
- shadcn/ui
- Aceternity UI components (Webcam Pixel Grid, 3D Card)
- next-themes (theme switch)
- Sonner (toasts)

## Key Features

- Premium multi-page portfolio (`/`, `/work`, `/about`, `/contact`)
- Real project case studies with category filters
- 3D card interactions with reduced-motion and form-focus safety
- Smooth reveal animations (CSS + IntersectionObserver)
- Reactive themed background
- Contact form with FormSubmit integration
- SEO-ready metadata + sitemap + robots
- Initials favicon (`MIS`)

## Project Structure

```txt
app/
  page.js
  work/page.js
  about/page.js
  contact/page.js
  layout.js
  sitemap.js
  robots.js
  icon.svg
components/
  ...UI and page sections
data/
  projects.js
  metrics.js
  skills.js
  timeline.js
  testimonials.js
lib/
  analytics.js
  useInView.js
  useReducedMotion.js
styles/
  globals.css
public/
  images/
  Masaba-Ian-Samuel-CV.pdf
  og-template.svg
```

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`

## Build

```bash
npm run lint
npm run build
npm start
```

> Build currently uses webpack (`next build --webpack`) for local stability.

## Content Management

Edit these files to update portfolio content:

- Projects and highlights: `data/projects.js`
- Metrics: `data/metrics.js`
- Skills: `data/skills.js`
- Timeline: `data/timeline.js`
- Testimonials: `data/testimonials.js`

## Contact Form

The contact form posts to FormSubmit:

- Endpoint: `https://formsubmit.co/ajax/masabaian332@gmail.com`
- File: `components/ContactForm.jsx`

## Social Links

Configured in `components/ContactForm.jsx`:

- LinkedIn: `https://www.linkedin.com/in/masaba-ian-0b6050259/`
- GitHub: `https://github.com/Sabas32`

## Assets

- Hero profile image: `public/images/profile/masaba-ian-samuel.jpg`
- CV file: `public/Masaba-Ian-Samuel-CV.pdf`
- Slider visuals: `public/images/slider/*`

## Deployment

You can deploy on Vercel, Netlify, or any Node-compatible host.

Recommended workflow:

1. Push to GitHub
2. Import repo into your host
3. Set build command: `npm run build`
4. Set start command: `npm start`

## Author

**Masaba Ian Samuel**  
COO & Head Frontend Developer, Tak Kinship
