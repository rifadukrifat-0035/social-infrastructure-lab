# Social Infrastructure Lab

Single-page showcase for the Social Infrastructure Lab at PUST.

## Run and build

```bash
npm install
npm run dev
npm run typecheck
BASE_PATH=/social-infrastructure-lab npm run build
```

The static site is exported to `out/`. GitHub Pages deploys on pushes to `main`.

## Edit content

Edit lab copy and research areas in `src/data/lab.ts`, projects in `src/data/projects.ts`, team profiles in `src/data/team.ts`, and publications in `src/data/publications.ts`. Site identity and PI contact details are in `src/config/site.ts`. Keep draft copy marked with `draft: true`.
