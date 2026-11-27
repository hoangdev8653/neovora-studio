# Nexora Studio conventions

- Treat the files in `docs/` as the product source of truth before changing UI or copy.
- Build the landing page as composable sections under `components/sections/`; do not put a large page implementation in one file.
- Keep marketing copy and case-study data in `content/`, separate from presentation components.
- Use animation to clarify workflows or hierarchy. Respect `prefers-reduced-motion` and avoid continuous non-essential motion.
- Keep the site fast: defer non-critical animation, optimize media, and avoid autoplay video unless it materially demonstrates a product.
- Do not add tracking, external forms, analytics, or messaging integrations until the destination account and privacy copy are supplied.
