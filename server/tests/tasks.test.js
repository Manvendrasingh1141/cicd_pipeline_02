import {
    describe,
    it,
    expect,
    beforeAll,
    afterAll,
    beforeEach
} from "vitest";

import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

import app from "../src/app.js";

let mongo;

beforeAll(async () => {
    mongo = await MongoMemoryServer.create();

    await mongoose.connect(mongo.getUri());
});

beforeEach(async () => {
    await mongoose.connection.dropDatabase();
});

afterAll(async () => {
    await mongoose.disconnect();
    await mongo.stop();
});

describe("Task API tests", () => {

    it("should return API health status", async () => {
        const response = await request(app)
            .get("/api/health");

        expect(response.status).toBe(200);
        expect(response.body.status).toBe("ok");
    });

    it("should create a new task", async () => {
        const response = await request(app)
            .post("/api/tasks")
            .send({
                title: "Learn CI/CD"
            });

        expect(response.status).toBe(201);
        expect(response.body.title).toBe("Learn CI/CD");
        expect(response.body.completed).toBe(false);
    });

    it("should reject an empty task title", async () => {
        const response = await request(app)
            .post("/api/tasks")
            .send({
                title: ""
            });

        expect(response.status).toBe(400);
    });

    it("should update a task", async () => {
        const created = await request(app)
            .post("/api/tasks")
            .send({
                title: "Old task"
            });

        const response = await request(app)
            .patch(`/api/tasks/${created.body._id}`)
            .send({
                completed: true
            });

        expect(response.status).toBe(200);
        expect(response.body.completed).toBe(true);
    });

    it("should delete a task", async () => {
        const created = await request(app)
            .post("/api/tasks")
            .send({
                title: "Delete this task"
            });

        const response = await request(app)
            .delete(`/api/tasks/${created.body._id}`);

        expect(response.status).toBe(200);
        expect(response.body.message).toBe(
            "Task deleted successfully"
        );
    });

});