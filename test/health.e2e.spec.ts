import { expect, test } from "@jest/globals";
import request from "supertest";
import { createApp } from "../src/app.js";

test("responde à rota de saúde pela interface HTTP", async () => {
  const response = await request(createApp()).get("/api/v1/health").expect(200);

  expect(response.body).toEqual({ status: "ok" });
});
