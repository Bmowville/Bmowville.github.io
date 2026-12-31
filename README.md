# Bryan Mowrey Portfolio

Source for [bmowville.github.io](https://bmowville.github.io/), a portfolio of data projects, software and formal proofs in Lean and Rocq.

## Technical profile

- Semantic HTML with structured metadata
- Responsive CSS without a framework or runtime dependency
- Accessible navigation, visible focus states, and reduced-motion support
- Static deployment through GitHub Pages

## Data sources

The two chart views show the January through June 2026 test in [CivicOps ML](https://github.com/Bmowville/civicops-ml/blob/main/docs/results.md). The six monthly averages in results.js come from [diagnostics.json](https://github.com/Bmowville/civicops-ml/blob/main/reports/diagnostics.json).

The SQL section reads the [published challenge data](https://bmowville.github.io/sql-mini-challenges/problems.json). It links each problem to the matching SQLite editor. If the data is unavailable, the direct links to the inventory problem and the challenge finder still work.

## Local preview

From the repository root:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.
