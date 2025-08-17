import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // css: {
  //   devSourcemap: true,
  // },
  // optimizeDeps: {
  //   exclude: ["sweetalert2/src/sweetalert2.scss"], // ⚠️ SCSS import may cause double injection
  // },
});
