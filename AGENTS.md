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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Landing page sections live in `src/components/site/`, one component per section; `src/routes/index.tsx` only composes them. Why: keeps the single page maintainable.
- Business content (packages, prices, contact details, nav) lives in `src/lib/site-data.ts`, not inline in components. Why: one place to update when the owner changes values.
- Generated artwork has white backgrounds and is blended onto the page with `mix-blend-multiply`. Why: lets the same image sit on ivory and yellow sections.
- Scroll reveals use the CSS-only `.reveal` class (scroll-driven animation) — no JS observers. Why: content stays visible without JavaScript and during SSR.
- Contact form submits through `submitContact` (`src/lib/contact.functions.ts`): stores in `contact_submissions`, then `notifyOwner`. Why: every enquiry must reach the owner.
