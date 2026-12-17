import { fireEvent, render, screen } from "@testing-library/react";
import { valueOf } from "../domain/darts";
import { SEGMENTS, VIEW_RADIUS, angleOf, pointAt } from "../shared/board/geometry";
import { EXAMPLE } from "../features/checkout/CheckoutIntro";
import { getShots } from "../domain/recommend";
import { judgeLanding } from "../domain/strays";
import App from "./App";

const SIZE = VIEW_RADIUS * 2;

beforeEach(() => {
  window.history.pushState({}, "", "/");
  window.localStorage.clear();
});
afterEach(() => jest.restoreAllMocks());

const clickBoard = ({ x, y }) => {
  const board = screen.getAllByRole("application")[0];
  board.getBoundingClientRect = () => ({ left: 0, top: 0, width: SIZE, height: SIZE });
  fireEvent.click(board, { clientX: x + VIEW_RADIUS, clientY: y + VIEW_RADIUS });
};

const renderOn68 = () => {
  render(<App />);
  fireEvent.click(screen.getByText("Try 68 on the board"));
};

const score = () => screen.getByLabelText("You’re on").value;
const pressed = (name) => screen.getByRole("button", { name }).getAttribute("aria-pressed");

test("clicking single 8 on 68 leaves 60 with two darts", () => {
  renderOn68();
  clickBoard(pointAt(134, angleOf(8)));
  expect(score()).toBe("60");
  expect(pressed("2 darts")).toBe("true");
});

test("a click clears the hover readout", () => {
  renderOn68();
  fireEvent.keyDown(screen.getByRole("application"), { key: "ArrowRight" });
  expect(screen.queryByText("Tap where your dart landed")).not.toBeInTheDocument();
  clickBoard(pointAt(134, angleOf(8)));
  expect(screen.getByText("Tap where your dart landed")).toBeInTheDocument();
});

test("two dart safety only shows with two darts", () => {
  renderOn68();
  expect(screen.queryByText(/Two Dart Safety/)).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "2 darts" }));
  expect(screen.getAllByText(/Two Dart Safety/).length).toBeGreaterThan(0);
});

test("every segment of the board can be clicked", () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText("What do you have left?"), { target: { value: "170" } });
  for (const { dart, id } of SEGMENTS) {
    const radius = { T: 103.5, D: 165.5, S: id.endsWith("109") ? 134 : 57 }[dart[0]];
    clickBoard(pointAt(radius, angleOf(Number(dart.slice(1)))));
    expect(score()).toBe(String(170 - valueOf(dart)));
    fireEvent.click(screen.getByText("Undo"));
  }
  expect(score()).toBe("170");
});

test("a checkout can be played to game shot, then restarted", () => {
  renderOn68();
  clickBoard(pointAt(103.5, angleOf(16)));
  clickBoard(pointAt(165.5, angleOf(10)));
  expect(screen.getByText("D10. Game shot!")).toBeInTheDocument();
  fireEvent.click(screen.getByText("New checkout"));
  expect(score()).toBe("");
});

test("a trip to the quiz doesn't lose your place", () => {
  renderOn68();
  clickBoard(pointAt(134, angleOf(8)));
  fireEvent.click(screen.getByText("Quiz"));
  fireEvent.click(screen.getByText("Checkout"));
  expect(score()).toBe("60");
});

test("the quiz marks and explains a wrong answer", () => {
  window.history.pushState({}, "", "/learn/68");
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "T20" }));
  expect(screen.getByText("× Not quite")).toBeInTheDocument();
  expect(screen.getByText(/T16 forgives more/)).toBeInTheDocument();
  expect(screen.getByText("0 / 1")).toBeInTheDocument();

  // Exploring afterwards doesn't change the mark
  clickBoard(pointAt(103.5, angleOf(16)));
  fireEvent.click(screen.getByRole("button", { name: /T16/ }));
  expect(screen.getByText("× Not quite")).toBeInTheDocument();
  expect(screen.getByText("0 / 1")).toBeInTheDocument();
});

test("clicking the board answers the quiz", () => {
  window.history.pushState({}, "", "/learn/68");
  render(<App />);
  clickBoard(pointAt(103.5, angleOf(16)));
  expect(screen.getByText("✓ Correct!")).toBeInTheDocument();
  expect(screen.getByText("1 / 1")).toBeInTheDocument();
});

test("random drills only ask finishable scores", () => {
  window.history.pushState({}, "", "/learn");
  jest.spyOn(Math, "random").mockReturnValue(0.999);
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Two darts" }));
  expect(screen.getByText("left").parentElement).toHaveTextContent("100");
  fireEvent.click(screen.getByRole("button", { name: "T20" }));
  fireEvent.click(screen.getByText("Next question"));
  expect(screen.getByText("left").parentElement).toHaveTextContent("98"); // Not 100 again, never 99
});

test("a custom drill needs a range", () => {
  window.history.pushState({}, "", "/learn");
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Custom" }));
  fireEvent.click(screen.getByText("Start quiz"));
  expect(screen.getByRole("alert")).toHaveTextContent("Pick at least one range.");
});

test("the old random practice URL goes to the quiz", () => {
  window.history.pushState({}, "", "/random");
  render(<App />);
  expect(window.location.pathname).toBe("/learn");
});

const startMatch = () => {
  window.history.pushState({}, "", "/match");
  const view = render(<App />);
  fireEvent.click(screen.getByText("Start match"));
  return view;
};
const typeTotal = (points) => {
  fireEvent.click(screen.getByText("Type the total instead"));
  fireEvent.change(screen.getByRole("textbox"), { target: { value: String(points) } });
};

test("a match opens on 19 for an amateur, and follows each dart", () => {
  startMatch();
  expect(screen.getByText("Just score. If it drifts off 19, you get 3 or 7.")).toBeInTheDocument();
  clickBoard(pointAt(134, angleOf(19)));
  expect(screen.getByText("482")).toBeInTheDocument();
});

test("a match can be played to game shot with totals, then undone", () => {
  startMatch();
  for (const points of [180, 60, 180, 60]) {
    typeTotal(points);
    fireEvent.click(screen.getByText(/^Leave /));
  }
  typeTotal(141);
  fireEvent.click(screen.getByRole("button", { name: "Dart 3" }));
  expect(screen.getByText("Leg: You")).toBeInTheDocument();
  fireEvent.click(screen.getByText("Undo"));
  expect(screen.queryByText("Leg: You")).not.toBeInTheDocument();
});

test("a match survives a reload", () => {
  const { unmount } = startMatch();
  typeTotal(100);
  fireEvent.click(screen.getByText("Leave 401"));
  unmount();
  render(<App />);
  expect(screen.getByText("401")).toBeInTheDocument();
});

test("a damaged saved match is ignored", () => {
  window.localStorage.setItem("dart-counter:match:v1", "{not json");
  window.history.pushState({}, "", "/match");
  render(<App />);
  expect(screen.getByText("Start match")).toBeInTheDocument();
});

test("checkout opens on what the site is for, with no score filled in", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Stop getting stuck on the checkout");
  expect(screen.getByLabelText("What do you have left?").value).toBe("");
  expect(screen.getByText("Easy to get stuck")).toBeInTheDocument();
  expect(screen.getByText("Room to miss")).toBeInTheDocument();
  expect(screen.queryByRole("application")).not.toBeInTheDocument();
});

test("typing a 1 neither errors nor hides the introduction", () => {
  render(<App />);
  const input = screen.getByLabelText("What do you have left?");
  fireEvent.focus(input);
  fireEvent.change(input, { target: { value: "1" } });
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  expect(screen.getByText("Try 68 on the board")).toBeInTheDocument();
  fireEvent.change(input, { target: { value: "12" } });
  expect(screen.queryByText("Try 68 on the board")).not.toBeInTheDocument();
});

test("the introduction doesn't come back between checkouts", () => {
  renderOn68();
  fireEvent.change(screen.getByLabelText("You’re on"), { target: { value: "" } });
  expect(screen.queryByText("Try 68 on the board")).not.toBeInTheDocument();
});

test("the tabs run checkout, quiz, match", () => {
  render(<App />);
  const names = screen.getAllByRole("link").map((link) => link.textContent);
  expect(names.filter((name) => ["Checkout", "Quiz", "Match"].includes(name))).toEqual(["Checkout", "Quiz", "Match"]);
});

test("the introduction's example is true", () => {
  const { score, darts, sides } = EXAMPLE;
  const [risky, safer] = sides;
  expect(getShots(score, darts)[0].aims).toEqual([safer.aim]);

  const misses = [
    [risky, "S5", 63],
    [risky, "S1", 67],
    [safer, "S8", 60],
    [safer, "S16", 52],
  ];
  for (const [side, dart, left] of misses) {
    expect(side.miss).toContain(String(left));
    expect(judgeLanding({ score, darts, dart })).toEqual({ dart, left, outcome: side.outcome });
  }
  // "A single and a double gets you out"
  for (const left of [60, 52]) {
    const doubles = Array.from({ length: 20 }, (_, i) => 2 * (i + 1));
    expect(doubles.some((double) => left - double >= 1 && left - double <= 20)).toBe(true);
  }
});

test("Rick Smith is credited without a link out", () => {
  window.history.pushState({}, "", "/about");
  render(<App />);
  expect(screen.getAllByText(/Rick Smith/).length).toBeGreaterThan(0);
  for (const link of screen.getAllByRole("link")) {
    expect(link.getAttribute("href")).not.toContain("ricksmith");
  }
});
