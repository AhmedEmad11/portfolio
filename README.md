# Portfolio

Personal portfolio site for Ahmed Emad Mahfouz. Next.js (App Router), React, Tailwind CSS 4 and TypeScript, exported as a static site.

## Commands

- `npm run dev` starts the dev server at http://localhost:3000.
- `npm run build` builds the static site into `out/`.
- `npm run lint` runs ESLint.

## Where content lives

- `src/content/site.ts`: name, headline, contact links, experience, skills, services.
- `src/content/projects.ts`: projects, case-study text, metrics and screenshots.
- `public/projects/`: screenshots. `public/Ahmed-Emad-Mahfouz-CV.pdf`: the CV.

## No-fabrication rule

Every claim, number, year, client or metric on the site must come from the content files, which in turn come from the CV, the freelance kit or the project READMEs. Do not add anything that is not sourced there. See `PLAN.md` for the full spec.
