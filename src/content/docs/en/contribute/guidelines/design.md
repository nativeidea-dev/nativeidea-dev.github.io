---
title: "Islands Design Conventions"
description: "Semantic theme roles, ExpUI dark/light vector icons, 10pt toolbar spacing, and accessibility conventions from DESIGN.md."
eyebrow: "Guidelines & Testing"
section: contribute
---

## Visual & Interaction Standards

- **Semantic Theme Roles**: Never hardcode dark-only colors in views; bind reactive styles to Islands semantic roles so Dark, Light, Solarized, and High Contrast adapt seamlessly.
- **ExpUI Vector Icons**: Register dark/light SVG icon pairs in `internal/icons` (including the 24 Endpoints icons and full Services icon set added in `v0.1.5`).
- **Toolbar & Density Metrics**: Right main toolbar uses 10pt spacing (`30pt`/`20pt` standard, `26pt`/`16pt` compact) with center-aligned settings and right-stripe buttons.
- **Accessibility**: Provide localized accessibility labels and full keyboard reachability for every control.
