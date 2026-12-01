import { defineConfig } from "tsup"

export default defineConfig([
  // Full editor (client-only)
  {
    entry: { index: "src/index.ts" },
    format: ["esm", "cjs"],
    dts: true,
    clean: true,
    external: ["react", "react-dom"],
    banner: { js: '"use client";' },
  },
  // Preview only: no tiptap runtime, no "use client" so it can render as a Server Component
  {
    entry: { preview: "src/preview.ts" },
    format: ["esm", "cjs"],
    dts: true,
    clean: false,
    external: ["react", "react-dom", /^@tiptap\//],
  },
])
