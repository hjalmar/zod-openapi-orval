import { defineConfig } from "orval";

export default defineConfig({
  api: {
    // input: "./api/openapi.json",
    input: "http://localhost:8080/api/v1/maintenance/openapi.json",
    output: {
      target: "./api/generated/api.ts",
      client: "fetch",
      mode: "split",
      schemas: "./api/generated/model",
      clean: true,
    },
  },
});
