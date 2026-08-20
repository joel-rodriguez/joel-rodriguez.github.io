# Joel Rodriguez Portfolio

Single-page portfolio built with **Next.js (App Router)** and **Tailwind CSS**, deployed to **GitHub Pages**.

## Project structure

```text
.
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── Education.tsx
│   ├── Experience.tsx
│   ├── Hero.tsx
│   ├── Navbar.tsx
│   ├── Projects.tsx
│   └── Skills.tsx
├── public/
│   ├── images/
│   └── resume.md
└── .github/workflows/deploy.yml
```

## Local development

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages

1. Push to `main`.
2. In GitHub repo settings, enable **Pages** and set source to **GitHub Actions**.
3. The workflow builds and deploys the static export from `out/`.
