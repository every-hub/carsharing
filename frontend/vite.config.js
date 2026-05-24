import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite"; // <-- Добавили это

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // <-- И добавили это
  ],
});
