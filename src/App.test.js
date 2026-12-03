import { fireEvent, render, screen, within } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

beforeEach(() => {
  window.history.replaceState(null, "", "/");
  Element.prototype.scrollIntoView = jest.fn();
});

test.each([
  ["/About", "about"],
  ["/Project", "projects"],
  ["/Resume", "resume"],
])("preserves %s as a section entry point", (path, id) => {
  window.history.replaceState(null, "", path);
  render(<App />);
  expect(window.location.hash).toBe("#" + id);
  expect(Element.prototype.scrollIntoView).toHaveBeenCalled();
});

test("mobile navigation dismisses on Escape and restores focus", () => {
  render(<App />);
  const toggle = screen.getByRole("button", { name: "Open navigation" });
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute("aria-expanded", "true");
  fireEvent.keyDown(document, { key: "Escape" });
  expect(toggle).toHaveFocus();
  expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("selecting a project screenshot updates the image and button state", () => {
  render(<App />);
  const gallery = screen.getByRole("article", { name: "CivicTrack" });
  const button = within(gallery).getByRole("button", {
    name: "Citizen dashboard",
  });
  fireEvent.click(button);
  expect(button).toHaveAttribute("aria-pressed", "true");
  expect(
    within(gallery).getByAltText("CivicTrack — Citizen dashboard"),
  ).toHaveAttribute("src", "/media/citizen.webp");
});
