<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Persist production projects through authenticated TanStack server functions and tenant-scoped RLS; browser stores remain prototype-only because client flags cannot authorize access.
- Keep tenant membership and roles in user_roles, separate from editable profiles; server functions validate the explicit tenant on every project request to prevent cross-tenant reads.
- Record project changes with database triggers in the same transaction; forbid audit UPDATE/DELETE so even privileged callers cannot rewrite history.
- Keep production pages under the managed _authenticated layout; legacy session modules are explicitly labelled prototypes until migrated to the canonical data model.
