import { render, screen } from "@testing-library/react";
import Greeting from "../app/components/Greeting";

describe("Greeting", () => {
  test("renders the greeting text", () => {
    render(<Greeting name="Elli" />);

    expect(screen.getByText("Hello, Elli!")).toBeInTheDocument();
  });
});
