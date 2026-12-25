# FEEDBACK 2.1

DOTZERO / Personal Research Lab. An independent observatory of AI capability, research automation and recursive progress.

**Research snapshot:** 2026-12-25. The published record describes the available evidence with explicit limits. FEEDBACK does not forecast a date for AGI or claim sustained autonomous self-acceleration has been demonstrated.

## Experience

- **Story:** continuous narrative, interactive research loop, measured capability views, four core evidence readings, three-control scenario and three possible trajectories.
- **ACCELERATOR:** standalone interactive history of models, autonomy, compute, infrastructure, algorithms, capital and research milestones.
- **Research:** full v2 evidence registry and numerical monitor, six threshold criteria, advanced 13-control simulator, source-linked methods and downloadable data, proposed matched-budget NeuralBridge study, and research notes. All seven indicators remain available.

The simple scenario maps its controls to the same v2 mathematical engine; it passes those assumptions into the advanced view. The historical METR endpoints and OSWorld comparison are separate capability proxies, with source attribution and scope limitations. No empirical series of recursive generation times or probability of AGI is inferred.

## Run locally

Requires Node.js 22.12+.

```bash
npm ci
npm test
npm run build
npm run dev
```

The static Vite build uses relative assets and hash routes for GitHub Pages. Deployment is restricted to the existing main-branch workflow. Changes are reviewed through pull requests before deployment.

## Research record

- `src/model.ts` — source and evidence registry, indicator readings.
- `src/data/horizons.json` — METR Figure 10, TH1.1 + TH2 model horizon data, estimates and 95% confidence intervals (source attribution in file).
- `src/data/measurements.json` — heterogeneous measured series with their own scopes, units, provenance and limitations.
- `src/simulator.ts` — abstract mathematical model and presets.
- [Research methodology](docs/methodology.md)
- [Research review and revision record](docs/review-2026-12-25.md)

`npm run check-sources` downloads a candidate source review into `research-review/`. No reviewed data or interpretation changes without editorial review. The weekly workflow is available once merged on the default branch.

## License and attribution

Existing repository ownership remains unchanged. Third-party empirical data retain their source attribution and applicable rights. No rights are asserted over original publications. METR's original data link and methodology are retained with every exported series.
