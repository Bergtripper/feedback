# FEEDBACK 2.0 | Research methodology

Version 2.0, editorial review 2026-12-25.

## Scope and estimands

We track evidence for acceleration of AI research attributable to AI-mediated improvements. The unit of observation should be stated: research task, research workflow, evaluated system, lab workload or validated successor transition. We avoid an aggregate index because these units do not share a defensible denominator.

| Dimension | Operational measurement | Confounding factors |
|---|---|---|
| C | Held-out verified AI R&D task success, quality and breadth under fixed resources. Time horizon is a proxy. | Evaluator changes, task selection, model scaffolds, inference budget, saturation. |
| K | Share of explicitly listed stages completed without task-level human judgment, plus intervention count and type. | Definitions of autonomy, hidden human corrections, high-level direction, deployment permissions. |
| R | Difference in research improvement productivity between an improved successor and a frozen-parent control over independent held-out tasks and equal elapsed time or resources. Report absolute and relative effects. | Selection bias, new resources, evaluator overfit, external software and tasks. |
| τ | Wall-clock time from versioned initial research state to accepted, independently validated successor. Include failed attempts and validation; record resource vector and human labor. | Changing cycle definition, quality thresholds, parallelism and unreported failures. |
| E | Validated output per resource vector (compute, energy, cost, researcher hours and elapsed time) at matched quality. | Resource prices, hardware changes, outsourcing and external dependencies. |
| V | Rate of false acceptance/rejection by the research system against a blinded independent evaluator; replication and transfer. | Common model biases, test leakage, unreported rejects, changing rubrics. |
| N | Net difference between a collaborative architecture and the strongest relevant individual/independent-sampling baseline, at matched total resources. Include communication overhead. | Best-of-k, task decomposability, model strength, training amortization, budget, correlated errors. |

R requires causal attribution. Observing several accepted edits to an agent gives evidence of bounded improvement but cannot identify R numerically without a control. τ is distinct from model release cadence and the METR task-completion horizon. Full global research autonomy is neither inferred from a single closed benchmark nor necessary for partial research acceleration.

## Evidence intake

Every claim identifies source IDs, typology, direction, confidence and a material limitation. Confidence is an editorial assessment of the narrow claim, not a numerically calibrated probability. Observations report what evaluators or authors measured; estimates are modeled/proxy values; theoretical hypotheses and scenario models are separated. Developer self-reports are labeled. Preprints are not described as independently replicated. Publication dates, model release dates, observation dates and review dates are different fields. Unknown actual observation dates remain unspecified.

Each measurement record provides the original scope, unit, source and uncertainty where available. Upper bounds such as below 1% are stored as inequalities; an unknown is never encoded as zero. Comparisons among heterogeneous series are not pooled. METR Figure 10 uses the combined TH1.1 + TH2 suite and a 50% success threshold. Its 95% confidence intervals are uncertainty on that estimate, not the time horizon at 95% success. We do not splice older TH1.1 or unstated 80%-success values into it. Extrapolation beyond the longest task threshold is marked weakly constrained. The 80%-success series and complete resource-adjusted τ history are absent in this snapshot.

Sources are reviewed and recorded in Git. `npm run check-sources` checks the frozen METR data export for drift and collects relevant feed candidates; it does not infer a new assessment or silently change the dataset. HTTP or format errors are surfaced. Review new source identity, release date, units, methodology, source data, limitations, and attribution before committing an updated snapshot. Update this document and revision notes when definitions change.

## Proposed threshold criteria

T1 defined autonomous tasks; T2 useful hypothesis formation; T3 complete research cycles; T4 validated retained improvement of the research system; T5 improvement to the production of further improvements; T6 resource-adjusted improvement rate increases. These are separately assessable criteria, not mandatory chronological stages for every partial form of acceleration. A strong scoped claim requires T3–T6 jointly and independent quality/attribution checks. The screening minimum of three transitions at T5 and four comparable cycles at T6 is a design convention, not a statistical guarantee. Adequate repetitions depend on variability and design.

## Scenario equations

All units are normalized. The initial productive capability is C0 > 0. A = C/C0. K (closure), E (relative efficiency), V (valid share of accepted changes), and N (net collaboration multiplier) are fixed assumptions. Let p be gross improvement potential per initial cycle, b be elasticity, d diminishing returns, f irreducible cycle duration, k time elasticity, l decay per cycle, and x external progress per initial time unit.

    G(C) = C0 * K * p * E * N * A^b / (1 + d * max(0, A - 1))
    R(C) = G(C) * (2V - 1) / C
    tau(C) = f + (1 - f) * max(A, 0.01)^(-k)
    C_next = max(0, C + C*R(C) - l*C + x*C0*tau(C))

The symmetric invalid-change loss is a simplifying modeling choice, not a measurement. The non-recursive control freezes A = 1 in the gain and duration terms, retaining the same assumptions, initial state and external input rate. Results are evaluated at a shared elapsed time using the last completed state. The model holds fixed a normalized opportunity budget per cycle; shorter cycles can imply increased opportunity throughput per time. It does not account for a physical compute scheduling budget or dynamically vary K/E/V/N.

Positive duration floor, maximum cycles, depletion and a numerical upper limit guarantee termination. No coefficients are calibrated. Presets illustrate stagnation, diminishing returns, near-linear, exponential, accelerating and regressing behavior under stylized settings; finite trajectories do not identify asymptotic dynamics. Simulations do not constitute forecasts, probabilities or operational self-improvement systems.

## NeuralBridge

Our proposed experiment compares equal-budget single model, best-of-k, text-mediated teams and representation-mediated teams under shared held-out task distributions and validators. Record all trials, model versions, bridge setup cost, inference compute, elapsed time, verification failures and human interventions. Research tasks and outcomes must be specified before evaluating; report effect sizes with uncertainty. The public observatory contains no private NeuralBridge run data. Future authorized public artifacts may be registered as DOTZERO evidence, separate from third-party evidence.
