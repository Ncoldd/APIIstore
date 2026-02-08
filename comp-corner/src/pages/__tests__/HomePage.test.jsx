import { render, screen } from "@testing-library/react";
import HomePage from "../HomePage";
import { vi } from 'vitest'


describe("HomePage", () => {
  test("renders without crashing", () => {
    render(<HomePage />);
  });

  test("displays main homepage content", () => {
    render(<HomePage />);
    expect(
      screen.getByText(/component corner/i)
    ).toBeInTheDocument();
  });
});
