# Social Infrastructure Lab

The website of the Social Infrastructure Lab in the Department of Urban and Regional Planning at PUST. It will share information about the lab, its people, research projects, publications, and news.

Setup coming in Phase 1

### Data & Methods

The five synthetic Pabna points demonstrate the map interface. They do not represent surveyed facilities. Add paired GeoJSON and CSV files in public/data, then update the map source and dataset table in MapView.tsx and DataTools.tsx. Use GeoJSON Point coordinates in longitude, latitude order (WGS84). Document collection methods and redistribution permission before release.

| Field | Meaning |
|---|---|
| name | Public facility label |
| category | health, education, community, recreation, or markets |
| source | Survey or dataset provenance |
| survey_date | ISO date, or null if unknown (blank in CSV) |
| license | Redistribution license |
