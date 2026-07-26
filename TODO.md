# Standalone Project Conversion TODO

## ✅ Step 1: Copy external assets into src/assets/

- [x] Create `src/assets/generated_images/` directory
- [x] Copy images from `attached_assets/generated_images/`
- [x] Create `src/vite-env.d.ts` for image type declarations

## ✅ Step 2: Fix tsconfig.json

- [x] Remove `extends: "../../tsconfig.base.json"`
- [x] Inline necessary compiler options
- [x] Remove `references` to lib/api-client-react
- [x] Add proper path aliases

## ✅ Step 3: Fix vite.config.ts

- [x] Change `@assets` alias to local `./src/assets`
- [x] Use `fileURLToPath` instead of `import.meta.dirname`
- [x] Remove external monorepo paths

## ✅ Step 4: Fix package.json

- [x] Rename from `@workspace/we-womenethnics` to `we-women-ethnics`
- [x] Remove all `catalog:` and `workspace:` references
- [x] All versions are real npm versions

## ✅ Step 5: Remove @replit comments from source files

- [x] Clean button.tsx (remove `// @replit` comments)

## ✅ Step 6: Update source imports (@assets/ → @/assets/)

- [x] hero-section.tsx
- [x] collections-section.tsx

## ✅ Step 7: Update index.html + components

- [x] Remove "nx" from index.html title
- [x] Remove "HARDEV nx" from footer
- [x] Remove "HARDEV nx" from about section
- [x] Remove "HARDEV nx" from hero section

## ✅ Step 8: Create Cloudflare Pages config

- [x] Create `public/_headers` for security headers
- [x] Create `public/_redirects` for SPA routing

## ✅ Step 9: Fix root-level files

- [x] Simplify root package.json (remove workspace config)
- [x] Remove pnpm-workspace.yaml (cleaned up)
- [x] Remove pnpm-lock.yaml (cleaned up)
- [x] Clean up root node_modules

## ✅ Step 10: Test the build

- [x] `npm install` — ✅ SUCCESS (295 packages, 0 vulnerabilities)
- [x] `npm run build` — ✅ SUCCESS (built in 6.85s)
