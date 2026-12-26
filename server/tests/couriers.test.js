
import request from "supertest";
import { describe, expect, it } from "vitest";
import app from "../src/app";

describe("GET /couriers/getLocations", () => {
    it("returns courier locations successfully", async () => {
        const response = await request(app)
            .get("/couriers/getLocations");

        expect(response.status).toBe(200);

        expect(response.body).toHaveProperty("offices");
        expect(response.body).toHaveProperty("officeCities");
        expect(response.body).toHaveProperty("addressCities");

        for (const courier of ["speedy", "econt"]) {
            expect(response.body.offices[courier]).toBeInstanceOf(Array);
            expect(response.body.officeCities[courier]).toBeInstanceOf(Array);
            expect(response.body.addressCities[courier]).toBeInstanceOf(Array);
        }
    });

    it("returns offices with the expected structure", async () => {
        const response = await request(app)
            .get("/couriers/getLocations");

        expect(response.status).toBe(200);

        const office = response.body.offices.speedy[0];

        expect(office).toHaveProperty("id");
        expect(office).toHaveProperty("bg");
        expect(office).toHaveProperty("en");
        expect(office).toHaveProperty("address");
        expect(office).toHaveProperty("city.id");
        expect(office).toHaveProperty("city.name");
    });

    it("returns cities with the expected structure", async () => {
        const response = await request(app)
            .get("/couriers/getLocations");

        expect(response.status).toBe(200);

        const city = response.body.addressCities.speedy[0];

        expect(city).toHaveProperty("id");
        expect(city).toHaveProperty("name");
    });
});