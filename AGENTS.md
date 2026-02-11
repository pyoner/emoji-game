# Agent Guidelines for emoji-game

## Technology Stack

- **Framework**: SvelteKit 2.x with Svelte 5.x (using runes)
- **Platform**: Cloudflare Workers/Pages
- **Language**: TypeScript with strict mode enabled
- **Build Tool**: Vite 7.x
- **Package Manager**: Bun (use `bun run` for scripts)

## Available Scripts

```bash
# Development
bun run dev          # Start development server with Vite
bun run preview      # Build and preview with Wrangler locally

# Building
bun run build        # Build for production
bun run deploy       # Build and deploy to Cloudflare

# Type Checking
bun run check        # Run svelte-check with TypeScript
bun run check:watch  # Run type checking in watch mode

# Code Quality
bun run lint         # Run Prettier and ESLint checks
bun run format       # Auto-format code with Prettier

# Cloudflare
bun run gen          # Generate Wrangler types
bun run cf-typegen   # Generate types to worker-configuration.d.ts
```

**Note**: There are no test scripts configured. To add tests, configure Vitest or another test runner first.

## Code Style Guidelines

### Formatting (Prettier)

- Use **tabs** for indentation
- **Single quotes** for strings
- **No trailing commas**
- **Print width**: 100 characters
- **Plugins**: prettier-plugin-svelte for .svelte files

### Linting (ESLint)

- Extends: `@eslint/js` recommended, `typescript-eslint` recommended, `eslint-plugin-svelte` recommended
- **Rule**: `no-undef` is disabled (TypeScript handles this)
- Ignores files listed in `.gitignore`

### TypeScript Configuration

- **Strict mode**: Enabled
- **Module resolution**: bundler
- **Import extensions**: Use `.js` extensions for relative imports (rewriteRelativeImportExtensions enabled)
- **AllowJs**: true with checkJs for JS files
- Type definitions in `src/worker-configuration.d.ts` for Cloudflare Workers

### Naming Conventions

- **Components**: PascalCase (e.g., `MyComponent.svelte`)
- **Files**: kebab-case for non-component files (e.g., `utils.ts`, `helpers.js`)
- **Variables/functions**: camelCase
- **Constants**: UPPER_SNAKE_CASE or camelCase
- **Types/Interfaces**: PascalCase with descriptive names

### Import Conventions

- Use `$lib` alias for imports from `src/lib/` (e.g., `import { foo } from '$lib/utils'`)
- Use relative imports with `.js` extensions for TypeScript files (e.g., `import { bar } from './helpers.js'`)
- Group imports: external libs first, then `$lib` aliases, then relative imports
- Use `import type` for type-only imports

### Svelte 5 Conventions

- Use **runes** ($state, $derived, $effect, $props) instead of legacy reactivity
- Destructure `$props()` for component props: `let { prop1, prop2 } = $props()`
- Use `{@render children()}` for slot content in layout files
- Components should be self-contained and reactive

### Error Handling

- Prefer early returns over nested conditionals
- Use TypeScript's strict null checks to prevent null/undefined errors
- Handle async errors with try/catch blocks
- Use SvelteKit's error handling for route-level errors

### Project Structure

```
src/
├── lib/              # Shared utilities, components, stores
│   ├── assets/       # Static assets (images, icons)
│   └── index.ts      # Library exports
├── routes/           # SvelteKit routes
│   ├── +layout.svelte # Root layout
│   └── +page.svelte   # Root page
├── app.d.ts          # Global type declarations
└── worker-configuration.d.ts  # Cloudflare Workers types
static/               # Static files served as-is
```

## MCP Tools Available

This project has access to the Svelte MCP server with these tools:

### 1. list-sections

Use FIRST to discover all available documentation sections. Returns structured list with titles, use_cases, and paths.

### 2. get-documentation

Retrieves full documentation content for specific sections. After listing sections, analyze use_cases and fetch ALL relevant sections for the task.

### 3. svelte-autofixer

Analyzes Svelte code and returns issues/suggestions. **MUST use** when writing Svelte code. Call repeatedly until no issues remain.

### 4. playground-link

Generates a Svelte Playground link with provided code. Ask user for confirmation before calling. Never use if code was written to project files.

## Cloudflare Workers Configuration

- **Adapter**: `@sveltejs/adapter-cloudflare`
- **Configuration**: `wrangler.jsonc`
- **Platform types**: Defined in `src/app.d.ts` with `App.Platform` interface
- **Environment**: Access via `platform.env` in server-side code

## Pre-commit Checklist

Before completing any task:

1. Run `bun run check` to ensure no TypeScript/Svelte errors
2. Run `bun run lint` to ensure code style compliance
3. Run `bun run format` if linting fails due to formatting
4. Verify the build works: `bun run build`
5. For Svelte files: Use `svelte-autofixer` to validate component code

## Important Notes

- **Never commit secrets**: Do not commit `.env`, `wrangler.toml` with secrets, or credential files
- **No tests currently**: The project has no test runner configured. If adding tests, use Vitest
- **Bun required**: Use `bun run` instead of `npm run` for all scripts
- **Cloudflare-specific**: This app deploys to Cloudflare Workers, use Wrangler for local dev simulation
