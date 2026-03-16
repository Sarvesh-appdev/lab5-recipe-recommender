import request from "supertest";
import { handler } from "../netlify/functions/api.js";

describe("Recipe API", () => {
    it("should return data", async () => {
        const res = await request(handler).get("/api/recipes?ingredient=chicken");
        expect(res.statusCode).toBe(200);
    });
});