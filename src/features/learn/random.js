export const randomItem = (items) =>
  items[Math.floor(Math.random() * items.length)];

/**
 * Picks a range, then a score in it, so a short range comes up as often as a
 * long one. Skips the score just asked when there's another to ask.
 */
export const drawScore = (pools, previous) => {
  const fresh = pools
    .map((pool) => pool.filter((score) => score !== previous))
    .filter((pool) => pool.length);
  return randomItem(randomItem(fresh.length ? fresh : pools));
};
