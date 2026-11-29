# Gunjan Rajgure - AI Systems Portfolio (v2)

A redesign of the portfolio site, kept separate from the original
(`portfolio-website`). Same content and the same measured numbers; new visual
system and layout. Static HTML, CSS and a little JavaScript, no build step.

## Design idea

The site reads like a measured research notebook: every result sits next to its
baseline. Colour carries meaning throughout:

- cobalt is a measured result
- dashed grey is the baseline
- ochre is a caveat

The hero is "Figure 1", a dumbbell plot of all five systems, each moving from its
baseline to its result on its own scale. That is the one animation on the page,
and it is skipped when the visitor prefers reduced motion.

Type: Source Serif 4 for headings and numbers, Hanken Grotesk for text.
Light and dark themes follow the system setting, with a manual toggle.

## Preview

Serve the folder and open it in a browser:

```
python -m http.server 8765
```

Then visit http://127.0.0.1:8765.

## Updating numbers

Every number comes from the source repositories' READMEs, `docs/resume_bullets.md`
or `docs/benchmarks/`, with its baseline and caveat. Update a number only when the
source repository's evidence changes, and keep Figure 1 (`.dumbbells` in
`index.html`) in step with the case studies below it. Row positions in Figure 1 are
percentages of each row's own scale (`--b` baseline, `--r` result).

## Hosting

Not published yet. To use GitHub Pages: Settings > Pages > Deploy from a branch >
`main` / root. `.nojekyll` is included.

## Review pass (2026-11-29)

Checked against web-design-guidelines, ui-ux-pro-max, design-taste-frontend's
copy-lint, emil-design-eng, animate and apple-design. Changes made:

- Figure 1 moves only `transform` now (no `left`), with a strong ease-in-out over
  700ms and a short uneven stagger. It doesn't play at all when the visitor
  prefers reduced motion.
- Every control and link outside running text is at least 44px tall.
- Hover effects apply only to a mouse or trackpad. Touch gets `touch-action:
  manipulation` and no tap flash.
- Images have width and height set. The browser bar colour follows the theme
  toggle.
- The header has a soft edge shadow, and the theme change fades over 200ms.
- The site respects `prefers-reduced-transparency` and `prefers-contrast: more`.

Left as is, to keep the copy identical to the original site: copy-lint flags three
"X. Y." headings, five "X, not Y" phrases (mostly in the caveats), seven kicker
labels and the stat strips. These are suggestions for the copy, not defects.
