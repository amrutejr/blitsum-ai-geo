<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Frontend architecture

- Keep the landing page at `/` with one component per major section and shared mockup primitives, so the UI remains independently editable.
- Keep UI-only beta forms non-persistent and never simulate a reserved seat or a real signup count, because signup infrastructure is not connected.
- Define visual styling and semantic colors in `src/styles.css` and interactive variants in the shared Button, so the dark design remains consistent.
- Centralize service SVGs and the product mark in the shared brand-icons module; derive the favicon from the same product path so repeated marks stay consistent.
- Keep the marketing engine list separate from AI ranking data; use Embla Auto Scroll for continuous, swipeable motion that pauses on hover and respects reduced motion.
- Keep visibility demonstrations illustrative; use one viewport-aware timeline for forum, Google, and AI stages with pause and reduced-motion support, so simulated posts and rankings are never presented as live integrations.
