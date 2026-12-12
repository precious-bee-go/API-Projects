import { defineConfig } from "vitest/config";
export default defineConfig({
    server: { port: 5173, strictPort: true },
    test: {
        environment: "jsdom",
        globals: true,
        include: ["src/**/*.test.ts"],
        reporters: ["tree"],//onelinepertest:yourcheckpoints
        setupFiles: ["./src/setupTests.ts"],
    },
});