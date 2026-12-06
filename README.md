# Social Infrastructure Lab

The website of the Social Infrastructure Lab in the Department of Urban and Regional Planning at PUST. It will share information about the lab, its people, research projects, publications, and news.

## Run and deploy

Use Node 22 and npm. Run `npm ci` and `npm run dev` for local editing. Run `npm run build` to create the static site in `out/` and check its internal links. Serve that directory with any static HTTP server. For a GitHub project site set `NEXT_PUBLIC_BASE_PATH=/social-infrastructure-lab` and `NEXT_PUBLIC_SITE_ORIGIN=https://rifadukrifat-0035.github.io` at build time. For a custom domain set the origin and use an empty base path. On main pushes the included GitHub Actions workflow builds and deploys the export after Settings → Pages → Source is set to GitHub Actions.

## Edit content

Edit lab identity and the PI profile in `src/config/site.ts`. Collections in `content/` accept JSON records (or arrays) and Markdown with YAML front matter and plain-text body. See `src/lib/content.ts` for required fields. Keep slugs unique within a collection. Use null for unknown facts and mark incomplete records needsVerification. Add optional titleBn/bodyBn for Bangla versions; English text is the fallback. Edit interface copy in the language dictionary and bilingual components. Rebuild after changes. Empty positions and alumni collections have dedicated empty states. See [the content checklist](docs/TODO-content.md).

### Data & Methods

The five synthetic Pabna points demonstrate the map interface. They do not represent surveyed facilities. Add paired GeoJSON and CSV files in public/data, then update the map source and dataset table in MapView.tsx and DataTools.tsx. Use GeoJSON Point coordinates in longitude, latitude order (WGS84). Document collection methods and redistribution permission before release.

| Field       | Meaning                                              |
| ----------- | ---------------------------------------------------- |
| name        | Public facility label                                |
| category    | health, education, community, recreation, or markets |
| source      | Survey or dataset provenance                         |
| survey_date | ISO date, or null if unknown (blank in CSV)          |
| license     | Redistribution license                               |
