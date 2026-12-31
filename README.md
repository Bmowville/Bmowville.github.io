# Bryan Mowrey

This is the code for [my website](https://bmowville.github.io/). The site runs on GitHub Pages. I used HTML, CSS and a little JavaScript for the charts and the SQL problems.

## Where the numbers come from

The two chart views show the January through June 2026 test in [CivicOps ML](https://github.com/Bmowville/civicops-ml/blob/main/docs/results.md). The six monthly averages in results.js come from [diagnostics.json](https://github.com/Bmowville/civicops-ml/blob/main/reports/diagnostics.json).

The SQL section reads the [published challenge data](https://bmowville.github.io/sql-mini-challenges/problems.json). It links each problem to the matching SQLite editor. If the data is unavailable, the direct links to the inventory problem and the challenge finder still work.

## Local preview

Run this command in the folder that contains index.html.

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.
