# Worker entry and Node globals in `@cloudflare/vite-plugin`

A plugin that stands in for a framework sets the Worker's build input. If it points to the Worker's own file, the production build loses the globals that the Cloudflare plugin adds for `nodejs_compat`. Dev still has them. If it points to the undocumented `virtual:cloudflare/worker-entry`, both match.

```sh
pnpm install
pnpm check
```

| Input | Dev | Preview of the build |
| --- | --- | --- |
| The plugin's default | `function` | `function` |
| `./src/worker.ts` | `function` | **`undefined`** |
| `virtual:cloudflare/worker-entry` | `function` | `function` |

The values are `typeof performance.mark` inside the Worker.

To run it on v1, which reads `wrangler.jsonc` instead of `cloudflare.config.ts`:

```sh
pnpm add -D @cloudflare/vite-plugin@1.72.4
pnpm check
```

The compatibility date is 2026-03-01 on purpose. From 2026-03-17 the runtime has these globals itself, and the difference is gone.
