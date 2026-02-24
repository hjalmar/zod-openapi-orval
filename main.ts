import * as fs from "fs";
import z from "zod";
import { createDocument } from "zod-openapi";

// Example Zod schemas
const jobId = z.string();
const title = z.string();

// OpenAPI document
const document = createDocument({
  openapi: "3.1.0",
  info: { title: "My API", version: "1.0.0" },
  paths: {
    "/jobs/{jobId}": {
      put: {
        requestParams: { path: z.object({ jobId }) },
        requestBody: {
          content: { "application/json": { schema: z.object({ title }) } },
        },
        responses: {
          "200": {
            description: "200 OK",
            content: {
              "application/json": { schema: z.object({ jobId, title }) },
            },
          },
        },
      },
    },
  },
});

fs.writeFileSync("api/openapi.json", JSON.stringify(document, null, 2));
