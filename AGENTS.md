## Frontend architecture

- Keep the landing page at `/` with one component per major section and shared mockup primitives, so the UI remains independently editable.
- Keep UI-only beta forms non-persistent and never simulate a reserved seat or a real signup count, because signup infrastructure is not connected.
- Define visual styling and semantic colors in `src/styles.css` and interactive variants in the shared Button, so the dark design remains consistent.
- Centralize service SVGs and the product mark in the shared brand-icons module; derive the favicon from the same product path so repeated marks stay consistent.
- Keep the marketing engine list separate from AI ranking data; use Embla Auto Scroll for continuous, swipeable motion that pauses on hover and respects reduced motion.
- Keep visibility demonstrations illustrative; use one viewport-aware timeline for forum, Google, and AI stages with pause and reduced-motion support, so simulated posts and rankings are never presented as live integrations.
