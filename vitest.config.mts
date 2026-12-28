import path from "node:path"
import { defineConfig } from "vitest/config"

const DATABASE_URL =
  process.env.TEST_DATABASE_URL ?? "postgresql://postgres:postgres@127.0.0.1:5432/portflow_test"

// Les tests vident les tables : on refuse toute base qui n'est pas explicitement de test.
if (!new URL(DATABASE_URL).pathname.endsWith("_test")) {
  throw new Error("Le nom de la base TEST_DATABASE_URL doit se terminer par _test")
}

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
      "server-only": path.resolve(import.meta.dirname, "tests/server-only.ts"),
    },
  },
  test: {
    env: { DATABASE_URL, AUTH_SECRET: "secret-de-test", NEXT_PUBLIC_APP_URL: "http://localhost:3000" },
    projects: [
      { extends: true, test: { name: "unit", include: ["tests/unit/**/*.test.ts"] } },
      {
        extends: true,
        test: {
          name: "integration",
          include: ["tests/integration/**/*.test.ts"],
          globalSetup: "tests/integration/global-setup.ts",
          setupFiles: "tests/integration/setup.ts",
          fileParallelism: false,
        },
      },
    ],
  },
})
