# FEEDBACK 2.0

DOTZERO / Personal Research Lab. An independent observatory of AI capability, research automation and recursive progress.

**Research snapshot:** 2026-12-25. The published record describes the available evidence with explicit limits. FEEDBACK does not forecast a date for AGI or claim sustained autonomous self-acceleration has been demonstrated.

## Workspaces

- Overview and Monitor: dated qualitative readings and independent or developer-reported measurements, with downloadable data.
- The Loop and The Threshold: research-loop model and six proposed empirical criteria.
- Evidence: source-linked observations, estimates, hypotheses and scenarios, including contrary findings.
- Simulator: finite hypothetical cycle dynamics, matched-input frozen-feedback control, and downloadable assumptions and results.
- Timeline: historical model, autonomy, compute, infrastructure, algorithms, capital and research milestones.
- Experiments: proposed matched-budget NeuralBridge study. Private run records are excluded.
- Research Notes and Methods & Data: review history, operational definitions, primary sources and complete research snapshot.

## Run locally

Requires Node.js 22.12+.

```bash
npm ci
npm test
npm run build
npm run dev
```

The static Vite build uses relative assets and hash routes for GitHub Pages. Deployment is restricted to the existing main-branch workflow. The `feedback-v2` branch is for review.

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
