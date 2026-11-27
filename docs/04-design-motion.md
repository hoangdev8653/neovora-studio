# Design and motion direction

## Visual direction

- Near-black canvas, white typography, graphite panels
- Electric cobalt blue reserved for active workflows and primary calls to action
- Fine grid and line-work hint at connected systems
- Large editorial headlines paired with compact operational UI panels

## Motion hierarchy

1. Essential: section reveals, tab state changes, and workflow progression
2. Supportive: subtle hover elevation and number transitions
3. Optional: parallax grid or ambient glow, disabled for reduced-motion preference

## Implementation rules

- Use CSS transitions for simple hover/focus states.
- Use Framer Motion for local component transitions.
- Use GSAP ScrollTrigger only for the pinned process and workflow storytelling sequences.
- Never block content, navigation, or form completion behind animation.
- Ship a static layout first; add motion after responsive visual QA.

## Accessibility

- Honor `prefers-reduced-motion: reduce`.
- Maintain visible keyboard focus.
- Keep body text contrast at WCAG AA or better.
- Never use color alone to communicate a status.
