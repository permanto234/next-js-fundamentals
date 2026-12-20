import { render, screen } from "@testing-library/react";
import HybridPage from "../app/hybrid/page";

describe("HybridPage", () => {
  beforeEach(() => {
    global.fetch = jest.fn((url) => {
      if (url === "http://localhost:3000/api/posts") {
        return Promise.resolve({
          ok: true,
          json: async () => [
            { id: 1, title: "Mock post" },
            { id: 2, title: "Another mock post" },
          ],
        });
      }

      if (url === "http://localhost:3000/api/profile") {
        return Promise.resolve({
          ok: true,
          json: async () => ({ name: "Mock User", age: 42 }),
        });
      }
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("renders posts and profile data", async () => {
    const page = await HybridPage();
    render(page);

    expect(screen.getByText("Mock post")).toBeInTheDocument();
    expect(screen.getByText("Another mock post")).toBeInTheDocument();
    expect(screen.getByText("Welcome, Mock User!")).toBeInTheDocument();
    expect(screen.getByText("Age: 42")).toBeInTheDocument();
  });
});
