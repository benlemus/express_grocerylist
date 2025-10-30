process.env.NODE_ENV = "test";

const request = require("supertest");

const app = require("../app");
const items = require("../fakeDb");

let newItem = { name: "Eggs", price: 5.99 };

beforeEach(() => {
  items.push(newItem);
});

afterEach(() => {
  items.length = 0;
});

describe("GET /items", () => {
  test("Get all items from list", async () => {
    const res = await request(app).get("/items");

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ items: [newItem] });
  });
});

describe("POST /items", () => {
  test("Creating an item.", async () => {
    const bread = { name: "Bread", price: 3.99 };
    const res = await request(app).post("/items").send(bread);

    expect(res.statusCode).toBe(201);
    expect(res.body).toEqual({ added: bread });
  });

  test("Rsponds with 404 for invalid item name.", async () => {
    const res = await request(app).post("/items").send({});

    expect(res.statusCode).toBe(400);
  });
});

describe("GET /items/:name", () => {
  test("Get single item by name.", async () => {
    const res = await request(app).get("/items/Eggs");

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual(newItem);
  });

  test("Rsponds with 404 for invalid item name.", async () => {
    const res = await request(app).get("/items/milk");

    expect(res.statusCode).toBe(404);
  });
});

describe("PATCH /items", () => {
  test("Updates a single items info.", async () => {
    const res = await request(app)
      .patch(`/items/${newItem.name}`)
      .send({ name: "PeanutButter", price: 4.99 });

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({
      updated: { name: "PeanutButter", price: 4.99 },
    });
  });

  test("Rsponds with 404 for invalid item name.", async () => {
    const res = await request(app).patch("/items/milk");

    expect(res.statusCode).toBe(404);
  });
});

describe("DELETE /items", () => {
  test("Deletes a single item.", async () => {
    const res = await request(app).delete(`/items/${newItem.name}`);

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ message: "Deleted" });
  });

  test("Rsponds with 404 for invalid item name.", async () => {
    const res = await request(app).delete("/items/milk");

    expect(res.statusCode).toBe(404);
  });
});
