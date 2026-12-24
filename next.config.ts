import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

// El sitio es estático: todo el HTML se genera al compilar.
const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default createNextIntlPlugin()(nextConfig);
