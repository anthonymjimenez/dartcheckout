import { fireEvent, render, screen } from "@testing-library/react";
import { valueOf } from "../domain/darts";
import { SEGMENTS, VIEW_RADIUS, angleOf, pointAt } from "../shared/board/geometry";
import App from "./App";

const SIZE = VIEW_RADIUS * 2;

beforeEach(() => window.history.pushState({}, "", "/"));
afterEach(() => jest.restoreAllMocks());

const clickBoard = ({ x, y }) => {
  const board = screen.getAllByRole("application")[0];
  board.getBoundingClientRect = () => ({ left: 0, top: 0, width: SIZE, height: SIZE });
  fireEvent.click(board, { clientX: x + VIEW_RADIUS, clientY: y + VIEW_RADIUS });
};

const score = () => screen.getByLabelText("You’re on").value;
const pressed = (name) => screen.getByRole("button", { name }).getAttribute("aria-pressed");

test("clicking single 8 on 68 leaves 60 with two darts", () => {
  render(<App />);
  clickBoard(pointAt(134, angleOf(8)));
  expect(score()).toBe("60");
  expect(pressed("2 darts")).toBe("true");
});

test("a click clears the hover readout", () => {
  render(<App />);
  fireEvent.keyDown(screen.getByRole("application"), { key: "ArrowRight" });
  expect(screen.queryByText("Tap where your dart landed")).not.toBeInTheDocument();
  clickBoard(pointAt(134, angleOf(8)));
  expect(screen.getByText("Tap where your dart landed")).toBeInTheDocument();
});

test("every segment of the board can be clicked", () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText("You’re on"), { target: { value: "170" } });
  for (const { dart, id } of SEGMENTS) {
    const radius = { T: 103.5, D: 165.5, S: id.endsWith("109") ? 134 : 57 }[dart[0]];
    clickBoard(pointAt(radius, angleOf(Number(dart.slice(1)))));
    expect(score()).toBe(String(170 - valueOf(dart)));
    fireEvent.click(screen.getByText("Undo"));
  }
  expect(score()).toBe("170");
});

test("a checkout can be played to game shot, then restarted", () => {
  render(<App />);
  clickBoard(pointAt(103.5, angleOf(16)));
  clickBoard(pointAt(165.5, angleOf(10)));
  expect(screen.getByText("D10. Game shot!")).toBeInTheDocument();
  fireEvent.click(screen.getByText("New checkout"));
  expect(score()).toBe("");
});

test("a trip to Learn doesn't lose your place", () => {
  render(<App />);
  clickBoard(pointAt(134, angleOf(8)));
  fireEvent.click(screen.getByText("Learn"));
  fireEvent.click(screen.getByText("Checkout"));
  expect(score()).toBe("60");
});

test("Learn explains a less forgiving choice", () => {
  window.history.pushState({}, "", "/learn/68");
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "T20" }));
  expect(screen.getByText("T16 forgives more.")).toBeInTheDocument();
});

test("clicking the board in Learn picks an aim", () => {
  window.history.pushState({}, "", "/learn/68");
  render(<App />);
  clickBoard(pointAt(103.5, angleOf(16)));
  expect(screen.getByText("That’s the practical shot.")).toBeInTheDocument();
});

test("random drills only ask finishable scores", () => {
  window.history.pushState({}, "", "/learn");
  jest.spyOn(Math, "random").mockReturnValue(0.999);
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Two darts" }));
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("100");
  fireEvent.click(screen.getByRole("button", { name: "T20" }));
  fireEvent.click(screen.getByText("Next number"));
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("98"); // Not 100 again, never 99
});

test("a custom drill needs a range", () => {
  window.history.pushState({}, "", "/learn");
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Custom" }));
  fireEvent.click(screen.getByText("Start drill"));
  expect(screen.getByRole("alert")).toHaveTextContent("Pick at least one range.");
});

test("the old random practice URL goes to Learn", () => {
  window.history.pushState({}, "", "/random");
  render(<App />);
  expect(window.location.pathname).toBe("/learn");
});
