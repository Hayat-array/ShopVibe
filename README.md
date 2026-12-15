# ShopVibe

A React/TypeScript shopping UI prototype.

## Current repository status

The repository contains `App.tsx`, `main.tsx`, styles, and feature folders (`components/`, `contexts/`, `hooks/`, `lib/`, `pages/`, and `data/`).

**The project is not currently a complete installable application from a fresh clone.** At the time of this README update, the tracked repository does not contain `package.json`, a dependency lockfile, an `index.html` Vite entry point, or a `tsconfig.json`. Avoid claiming that `npm install` or `npm run build` works until these are restored.

## What needs to be restored

1. Recover the original project manifest, lockfile and build configuration from the source project if available; preserve exact dependency versions.
2. Restore the HTML entry point and TypeScript configuration that match the project.
3. Confirm that aliased imports (`@/...`) resolve in the bundler and TypeScript compiler.
4. Run a clean install and production build on a new machine.
5. Add a GitHub Actions build check and screenshots once the app builds.

## Files to explore

- `App.tsx` — application routes and providers
- `main.tsx` — React root
- `pages/` — screens
- `components/` — UI components
- `contexts/` and `hooks/` — reusable state and hooks

## Contributing

Bug fixes should include a short explanation and a reproducible test. Never commit secrets or actual payment/user data.

No Vercel deployment configuration is included in this project.
