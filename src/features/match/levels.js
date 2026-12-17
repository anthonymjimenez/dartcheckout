// How a player's usual average picks the number they score on. Below about 60,
// 19 scores more, because its misses are 7 and 3 where 20's are 5 and 1.
export const LEVELS = [
  { id: "under60", label: "Under 60", home: 19 },
  { id: "over60", label: "60 or more", home: 20 },
];

export const WHY_HOME = {
  19: "Scores on 19. Misses land in 7 and 3, where 20’s land in 5 and 1.",
  20: "Scores on 20. Your darts are tight enough that the bigger number pays.",
};
