# AGENTS.md

## Start Here
- This is a Lakebed v0 capsule for `stages-of-everything`.
- There is no `CONTEXT.md`; use [README.md](README.md) plus the source files for project context.
- App code lives in [server/index.ts](server/index.ts), [client/index.tsx](client/index.tsx), and [shared/](shared/).

## Hard Invariants
- Use `lakebed/server` only from `server/index.ts`.
- Use `lakebed/client` only from `client/index.tsx`.
- Keep `shared/` free of DOM, Node, env, and Lakebed runtime imports.
- Do not import npm packages or Node built-ins from app code.
- Do not add a CSS, PostCSS, or Tailwind build pipeline; use Tailwind classes directly in JSX.
- Read server-only environment variables through `ctx.env` and define them in `.env.lakebed.server`.

## Common Commands
- Run locally from this directory: `lakebed dev`
- Deploy from this directory: `lakebed deploy`
- Inspect local state while dev is running: `lakebed db list --port 3000`
- Dump local state while dev is running: `lakebed db dump --port 3000`
- Read local logs while dev is running: `lakebed logs --port 3000`

## Editing Rules
- Keep the capsule to one server entry and one client entry.
- Use auth through `ctx.auth` on the server and `useAuth()` on the client.
- Add Google sign-in with `<SignInWithGoogle />` or `signInWithGoogle()` from `lakebed/client`.
- Treat local Lakebed state as disposable; it resets when `lakebed dev` restarts.

## Validation
- For app changes, run `lakebed dev` and verify the UI and any touched server behavior.
- For deployed behavior, remember anonymous deploys cannot use server-side fetch until the deploy is claimed.
- Non-empty `.env.lakebed.server` files sync only after a deploy is claimed.
