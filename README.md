# Foundation for African Empowerment website

Next.js 16 frontend and retained Express/TypeScript backend in an npm workspace.
The frontend implements the structure and draft content from the supplied FAE
website PDFs, with labelled media and unconfirmed-content placeholders.

## Run locally

```powershell
npm.cmd ci
npm.cmd run dev
```

If environment files are absent, copy `frontend/.env.example` to
`frontend/.env.local` and `backend/.env.example` to `backend/.env` first.

- Website: http://localhost:3000
- Retained API: http://localhost:4000
- API health: http://localhost:4000/health

## Structure and editing

The homepage, About, Our Work, Projects, Impact, News, Get Involved, Donate,
Partner, Volunteer, Transparency and Contact pages follow the supplied sitemap.
Six project records and three draft articles share reusable page templates.

Edit `frontend/src/lib/site-content.ts` for content and navigation,
`frontend/src/components/site/` for shared sections and media placeholders,
and `frontend/src/styles/globals.css` for the design system. Page routes live
under `frontend/src/app/`.

Photo/graphic placeholders and bracketed draft fields are intentional. Preview
forms validate inputs and explain that they do not send or store submissions.
Payment processing, approved policies, translations, CMS editing, real media,
report downloads and production delivery integrations remain to be supplied.

## Check and build

With the site running, from the parent FAE folder:

```powershell
node tools/verify-site-structure.mjs
node tools/verify-site-browser.mjs
```

Stop the development server before building, then restart it afterwards:

```powershell
npm.cmd run build --workspace=frontend
```

The complete local setup, PDF sources, verification tools, Graphify and Mempalace
instructions are documented in `../PROJECT_SETUP.md`. No deployment is configured
by this local implementation.
