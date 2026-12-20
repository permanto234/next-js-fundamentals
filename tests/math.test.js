import { addNumbers } from "../app/utils/math";

describe("addNumbers", () => {
  test("adds two numbers", () => {
    expect(addNumbers(2, 3)).toBe(5);
  });

  test("handles zero", () => {
    expect(addNumbers(7, 0)).toBe(7);
  });
});
