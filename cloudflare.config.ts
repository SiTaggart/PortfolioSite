import type { CloudflareConfig } from "cf/config";

export default {
  worker: {
    compatibilityDate: "2026-05-12",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "@tanstack/react-start/server-entry",
    name: "portfolio-site",
    observability: {
      enabled: true,
    },
  },
} satisfies CloudflareConfig;
