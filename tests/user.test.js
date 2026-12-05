
import request from "supertest";
import app from "../src/app.js";
import AppDataSource from "../src/config/data-source.js";

describe("POST /users Integration Test", () => {

    let testEmail;

    beforeAll(async () => {
        await AppDataSource.initialize();
    });

    afterAll(async () => {
        if (AppDataSource.isInitialized) {
            await AppDataSource.destroy();
        }
    });

    beforeEach(() => {
        testEmail = `test${Date.now()}-${Math.random()}@example.com`;
    });

    afterEach(async () => {
        if (AppDataSource.isInitialized && testEmail) {
            await AppDataSource
                .getRepository("User")
                .delete({ email: testEmail });
        }
    });

    test("should create a new user and save it in PostgreSQL", async () => {

        const response = await request(app)
            .post("/users")
            .send({
                name: "Test User",
                email: testEmail,
                password: "test123456"
            });

        expect(response.statusCode).toBe(201);

        expect(response.body.message).toBe(
            "User created successfully"
        );

        const userRepository =
            AppDataSource.getRepository("User");

        const savedUser = await userRepository.findOne({
            where: { email: testEmail }
        });

        expect(savedUser).not.toBeNull();
        expect(savedUser.name).toBe("Test User");
    });

});
