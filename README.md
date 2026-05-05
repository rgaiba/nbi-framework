# Net Beneficial Influence (NBI) Framework

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.20043914.svg)](https://doi.org/10.5281/zenodo.20043914)
[![License: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](LICENSE)
[![Content: CC BY 4.0](https://img.shields.io/badge/content-CC%20BY%204.0-lightgrey.svg)](LICENSE-CONTENT.md)

**An interactive calculator and conceptual framework for evaluating cooperative human-AI clinical decision-making.**

Live demo: **[nbi.rahulgaibamd.com](https://nbi.rahulgaibamd.com)**
Archived release: **[doi.org/10.5281/zenodo.20043914](https://doi.org/10.5281/zenodo.20043914)**

---

## Background

Current artificial intelligence (AI) evaluation methods ask, *"Is AI better than clinicians?"* While this question is necessary, it is not sufficient. An accurate AI does not translate directly into improved diagnostic accuracy or outcomes unless clinicians use it and change their decisions as a result. Clinical decisions are implicitly Bayesian, and AI is often one of the considerations. In contrast to the now-common phrase *"human-in-the-loop,"* AI is, in fact, in the loop, and clinicians make the final decisions. Biases both in favor of and against AI have been well documented, and delivering the benefits of higher AI accuracy depends on baseline diagnostic accuracies and patterns of AI utilization by clinicians.

## What this framework does

The **Net Beneficial Influence (NBI) framework** asks, *"Does using AI make clinicians better?"*

A 2 × 2 matrix adjudicates the initial and final clinician decisions after AI inputs against a reference standard. Cases in which AI and clinicians agree on a decision offer no incremental accuracy gains for clinicians attributable to AI use, so they are excluded from the calculation. Only cases of disagreement are included.

Each disagreement case sorts into one of four cells:

| | Decision changed (ΔD = 1) | Decision unchanged (ΔD = 0) |
|---|---|---|
| **Initially wrong** (D<sub>i</sub> ≠ R) | **B**: Beneficial change | **IR**: Inappropriate resistance |
| **Initially right** (D<sub>i</sub> = R) | **H**: Harmful change | **AR**: Appropriate resistance |

Five explainable metrics derive from this 2 × 2:

| Metric | Formula | Interpretation |
|---|---|---|
| **NBI** | (B − H) / N<sub>disagree</sub> × 100 | Net beneficial influence (primary outcome) |
| **AIR** | B / (B + H) | Appropriate Influence Ratio (change quality) |
| **ECR** | B / (B + IR) × 100 | Error Correction Rate |
| **EIR** | H / (H + AR) × 100 | Error Induction Rate |
| **DIR** | (B + H) / N<sub>disagree</sub> × 100 | Decision Influence Rate (overall change rate) |

## Using the calculator

The site has two views: **Calculator** (the home view) and **About**.

The **Calculator** view has three input modes accessible as tabs:

- **Definitions**: variable definitions, the adjudication matrix structure, and a collapsible Formulae section with all five metric definitions.
- **Per-case**: add cases one row at a time (D<sub>i</sub>, A, D<sub>f</sub>, R, all binary 0/1). Each row auto-classifies. CSV upload also supported.
- **Direct**: set the four counts (B, H, IR, AR) directly with random sample and reset buttons.

The **dashboard** on the right (or below, on phones) recomputes all five metrics live as you change inputs. Each metric shows its value, 95% confidence interval (Wilson score for proportions; multinomial-difference variance for NBI), and a static interpretation. An "Adjudication matrix and influence flow" detail panel is available behind a toggle.

The **About** view introduces the framework with four signature patterns illustrating different combinations of clinician trust and AI accuracy, plus a limitations section.

## Local development

Requires Node.js 20 or later.

```bash
# Install
npm install

# Develop with hot reload
npm run dev          # http://localhost:5173

# Production build (offline-capable; all assets self-hosted)
npm run build        # outputs to dist/

# Preview the production build
npm run preview      # http://localhost:4173
```

## Project structure

```
src/
├── App.jsx                          composition root
├── main.jsx                          font and CSS imports
├── components/
│   ├── About.jsx                     About page (signature cards + limitations)
│   ├── Nav.jsx
│   ├── Footer.jsx
│   ├── Calculator/
│   │   ├── Calculator.jsx
│   │   ├── DefinitionsInput.jsx
│   │   ├── DirectInput.jsx
│   │   └── PerCaseInput.jsx
│   ├── Dashboard/
│   │   ├── Dashboard.jsx
│   │   ├── NbiHero.jsx
│   │   ├── SmallMetrics.jsx
│   │   ├── InfluenceFlow.jsx
│   │   └── metrics-config.jsx
│   └── shared/
│       ├── Chip.jsx
│       ├── Fraction.jsx
│       └── AdjudicationMatrix.jsx
├── lib/
│   └── nbi.js                        core math (adjudication, metrics, CIs)
└── styles/
    ├── theme.css                     design tokens
    ├── shared.css                    chips, fractions, matrix, legend
    ├── nav.css
    ├── layout.css
    ├── calculator.css
    ├── dashboard.css
    └── about.css
```

Build tooling: Vite + React 18, no runtime dependencies beyond React. Fonts (Source Serif 4, DM Sans, JetBrains Mono) are bundled via `@fontsource` so the deployed site has zero external network dependencies.

## Deployment

Continuous deployment to GitHub Pages via `.github/workflows/deploy.yml`. Every push to `main` triggers a build and publishes to the custom domain via the `public/CNAME` file.

## Citation

If you use the framework or this calculator, please cite as:

> Gaiba, R. *The Net Beneficial Influence Framework: Quantifying Cooperative Human-AI Decision-Making.* Version 1.0. Zenodo. 2026. https://doi.org/10.5281/zenodo.20043914

A `CITATION.cff` file is included in the repository root; GitHub renders a "Cite this repository" button that emits BibTeX, APA, and other formats automatically.

## License

This repository is **dual-licensed** to reflect that it contains both software and intellectual content.

- **Source code** is licensed under the **MIT License**. See [LICENSE](LICENSE).
- **Documentation, methodology, and written content** (README, About page, framework definitions, instructional prose) are licensed under **Creative Commons Attribution 4.0 International (CC BY 4.0)**. See [LICENSE-CONTENT.md](LICENSE-CONTENT.md).

The Net Beneficial Influence framework methodology is the intellectual contribution of Rahul Gaiba, MD. Please attribute appropriately when describing the framework in derivative work, presentations, or publications.

## Author

**Rahul Gaiba, MD** [![ORCID](https://img.shields.io/badge/ORCID-0000--0002--3256--1860-A6CE39?logo=orcid&logoColor=white)](https://orcid.org/0000-0002-3256-1860)
Bayhealth Medical Center, Dover, Delaware, USA
