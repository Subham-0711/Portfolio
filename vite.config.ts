import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ["react", "react-dom", "gsap", "three", "three-stdlib", "react-fast-marquee"],
  },
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (
              id.includes("@react-three") ||
              id.includes("rapier") ||
              id.includes("postprocessing") ||
              id.includes("n8ao")
            ) {
              return "vendor-r3f";
            }
            if (id.includes("three-stdlib") || id.includes("\\three\\") || id.includes("/three/")) {
              return "vendor-three";
            }
            if (id.includes("gsap")) {
              return "vendor-gsap";
            }
            if (id.includes("react-dom") || id.includes("\\react\\") || id.includes("/react/")) {
              return "vendor-react";
            }
          }
        },
      },
    },
  },
});
