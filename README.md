# Gunjan Rajgure - AI/ML portfolio (v2)

A rebuild of the portfolio, kept apart from the original `portfolio-website`. It is static
HTML, CSS and JavaScript with no build step. Every number on it is measured and comes from
the source repositories, shown next to its baseline and its caveat.

The earlier v2 design ("measured research notebook") is kept on the `notebook-design` branch.

## How it was built

- **Direction and craft:** the Taste Skill (design-taste-frontend). Its scripts set the layout,
  palette, type pairing and scroll moment, and its copy-lint, layout checker and finish gate
  checked the result.
  - Hero: centred
  - Navigation: centred
  - Close: a single large email button
  - Footer: a statement slab
  - Rhythm: one dark band
  - Buttons: tonal
  - Palette: cool grey and cobalt
  - Type: Funnel Display and Funnel Sans
  - Hero background: the painterly-landscape effect
  - Scroll moment: letters-assemble
- **Final pass:** Vercel's Web Interface Guidelines and Emil Kowalski's motion principles.
- **Hero window:** a real answer from the medical RAG's 2026-11-27 measured run, held-out
  question q021, cited to PMC10531022, answered in 0.50 s.
- **Benchmarks window:** a list of the five systems with tabs. Clicking a system, or using the
  arrow keys, opens its results, its baseline and its caveat.

## Files

- `index.html`: the page.
- `page.css`: page styles for the parts inside visuals.
- `page.js`: the benchmark tabs.
- `assets/`: the Taste Skill kit files the page uses, real tool icons from
  `assets/icons/icons-credits.json`, and the screenshots, posters and resume.

## Preview

```
python -m http.server 8765
```

Then open http://127.0.0.1:8765.

## Hosting

GitHub Pages serves the site from `main`, folder `/`.
