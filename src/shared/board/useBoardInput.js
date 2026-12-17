import { useRef, useState } from "react";
import { VIEW_RADIUS, centreOf, dartAt } from "./geometry";
import { cursorFor, dartUnder, moveCursor } from "./keyboard";

const pointOf = (event) => {
  const box = event.currentTarget.getBoundingClientRect();
  const toUnits = (offset, size) => (offset / size) * VIEW_RADIUS * 2 - VIEW_RADIUS;
  return {
    x: toUnits(event.clientX - box.left, box.width),
    y: toUnits(event.clientY - box.top, box.height),
  };
};

/** Mouse, touch and keyboard, all reduced to onDart(dart, point). */
export const useBoardInput = ({ onDart, startAt }) => {
  const [preview, setPreview] = useState(null);
  const [pointed, setPointed] = useState(false);
  const cursor = useRef(null);
  const pointer = useRef(null);

  if (!onDart) return { preview: null, pointed, handlers: {} };

  const handlers = {
    onPointerDown: (event) => {
      pointer.current = event.pointerType;
      setPointed(true);
    },
    onPointerMove: (event) => {
      if (event.pointerType === "mouse") setPreview(dartAt(pointOf(event)));
    },
    onPointerLeave: () => setPreview(null),
    onClick: (event) => {
      const point = pointOf(event);
      const touch = pointer.current === "touch";
      cursor.current = null;
      setPreview(null);
      onDart(dartAt(point, { touch }), point);
    },
    onBlur: () => {
      setPointed(false);
      cursor.current = null;
      setPreview(null);
    },
    onKeyDown: (event) => {
      setPointed(false);
      const current = cursor.current ?? cursorFor(startAt);
      const moved = moveCursor(current, event.key);

      if (moved) {
        event.preventDefault();
        cursor.current = moved;
        setPreview(dartUnder(moved));
      } else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        const dart = dartUnder(current);
        cursor.current = null;
        setPreview(null);
        onDart(dart, centreOf(dart));
      }
    },
  };

  return { preview, pointed, handlers };
};
