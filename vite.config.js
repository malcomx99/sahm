import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const rootDirectory = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(rootDirectory, "index.html"),
        contact: resolve(rootDirectory, "contact.html"),
        certifications: resolve(rootDirectory, "certifications.html"),
        about: resolve(rootDirectory, "about.html"),
        services: resolve(rootDirectory, "services.html"),
        projects: resolve(rootDirectory, "projects.html"),
        process: resolve(rootDirectory, "process.html"),
      },
    },
  },
});
