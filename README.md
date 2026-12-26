# Padmapritha Rajkumar — Personal Portfolio

A minimal, editorial-tech personal portfolio built with **React**, **Vite**, **Tailwind CSS**, **Lucide React**, and subtle **Framer Motion** transitions.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Updating Content & Assets (No Redesign Required)

All portfolio content is data-driven inside `src/data/`:

- `src/data/profile.js` — identity, hero copy, contact links, about, skills, LeetCode, education
- `src/data/projects.js` — featured projects and full case-study modal content
- `src/data/experience.js` — professional experience timeline
- `src/data/hackathons.js` — hackathons and technical innovation timeline
- `src/data/research.js` — academic research manuscript details
- `src/data/certificates.js` — central certificate registry (powers cards, filtering, search, and viewer modal)
- `src/data/achievements.js` — recognition and highlights

### Adding Your Real Assets

1. **Resume PDF**: Save your updated resume PDF at `public/resume/Padmapritha_Rajkumar_Resume.pdf`.
2. **Project Screenshots** *(optional)*: Drop screenshots inside `public/projects/` and set the `image` path on the corresponding entry in `src/data/projects.js`.
3. **Certificates**: Drop image files (`.png`, `.jpg`, `.jpeg`, `.webp`) into the matching subfolder under `public/certificates/`:
   - `public/certificates/ai/`
   - `public/certificates/programming/`
   - `public/certificates/cloud/`
   - `public/certificates/salesforce/`
   - `public/certificates/cybersecurity/`
   - `public/certificates/hackathons/`
   - `public/certificates/other/`

   Then add one object to `src/data/certificates.js` and the UI updates automatically.
