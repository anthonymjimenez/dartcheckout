import {
  alternative,
  avoid,
  noTwoDartFinish,
  practical,
  professional,
  safety,
} from "./shotTypes";

// Score -> recommendations, in display order. Omit types that don't apply.
// Source: Rick Smith, https://ricksmith.ca/Darts/dartsouts.htm
/** @type {Record<number, import("./shotTypes").Shot[]>} */
export const CHECKOUTS = {
  // 2-32
  2: [practical("D1")],
  3: [
    practical(
      "S1-D1",
      "This one intimidates a lot of people which is a good reason to practice it"
    ),
  ],
  4: [practical("D2")],
  5: [practical("S1-D2")],
  6: [
    practical(
      "D3",
      "Hitting a S3 leaves S1-D1. If you're feeling comfortable in your lead you might consider S2-D2"
    ),
    alternative("S2-D2"),
  ],
  7: [practical("S3-D2")],
  8: [practical("D4")],
  9: [practical("S1-D4")],
  10: [practical("D5")],
  11: [practical("S3-D4")],
  12: [practical("D6")],
  13: [
    practical(
      "S11-D1",
      "Safety Hitting a S8 still leaves you with a 2 dart finish. Avoid S5-D4 - hitting a S12 or S20 will bust"
    ),
    avoid("S5-D4", "Hitting a S12 or S20 will bust "),
  ],
  14: [
    practical(
      "D7",
      "If you're willing to waste a dart, shooting the 6/10 will leave either a D4 or D2"
    ),
    alternative("S6-D4"),
  ],
  15: [
    practical(
      "S13-D1",
      "Safety Hitting a S4 or S6 still leaves you with a 2 dart finish"
    ),
    avoid("S7-D4", "hitting a S16 or S19 will bust"),
    alternative("S11-D2"),
  ],
  16: [practical("D8")],
  17: [
    practical(
      "S13-D2",
      "Safety Hitting a S4 or S6 still leaves you with a 2 dart finish."
    ),
    avoid("S1-D8", "Hitting a S20 or S18 will bust"),
  ],
  18: [
    practical("D9"),
    alternative(
      "S10-D4",
      "If you're willing to waste a dart, shooting the 6/10 will leave either a D6 or D4"
    ),
  ],
  19: [
    practical("S11-D4", "Safety Hitting a S8 or S14 won't bust."),
    alternative(
      "S3-D8",
      "Hitting a S17 or T3 still leaves a double out but hitting a S19 will bust"
    ),
  ],
  20: [practical("D10")],
  21: [
    practical("S17-D2", "Safety Hitting a S3 still leaves a double out."),
    alternative("S19-D1", "Hitting a S7 or S3 still leaves a double out"),
  ],
  22: [practical("D11")],
  23: [
    practical(
      "S19-D2",
      "Safety Hitting a S7 or S3 still leaves a good double out."
    ),
  ],
  24: [practical("D12")],
  25: [practical("S17-D4", "Safety Hitting a S3 still leaves a double out")],
  26: [
    practical("D13"),
    alternative(
      "S6-D10",
      "If you're willing to waste a dart, shooting the 6/10 will leave either a D10 or D8"
    ),
  ],
  27: [
    practical(
      "S19-D4",
      "Safety Hitting a S7 or S3 still leaves a good double out"
    ),
  ],
  28: [practical("D14")],
  29: [practical("S17-D6", "Hitting a S3 still leaves a double out.")],
  30: [
    practical("D15"),
    alternative(
      "S6-D12",
      "If you're willing to waste a dart, shooting the 6/10 will leave either a D12 or D10"
    ),
  ],
  31: [
    practical("S7-D12", "Safety Hitting a S19 still leaves a good double out"),
  ],
  32: [practical("D16")],

  // 33-60
  33: [
    practical(
      "S1-D16",
      "Option #1 Hitting a S2 leaves a D15. Option #2 Hitting a T6 leaves a D15"
    ),
    safety("S17-D8", "Consider if you only have two darts in hand"),
  ],
  34: [practical("D17")],
  35: [
    practical(
      "S3-D16",
      "Split Decision - Shoot the wire between 3 & 19 which will leave a D16 or D8."
    ),
    alternative("S19-D8", " Beware D19 or T19 will bust"),
  ],
  36: [practical("D18")],
  37: [
    practical("S5-D16"),
    safety(
      "S17-D10",
      "Safety S3 or T3 will leave a one-dart finish. Beware T17 will bust"
    ),
  ],
  // TODO (from original): "what needs work still", noted after 37
  38: [
    practical("D19"),
    alternative(
      "S6/S10-D16 or D14",
      "If you're willing to waste a dart, another option is S6-D16 or S10-D14 - shoot the wire between 6 & 10"
    ),
  ],
  39: [
    practical("S7-D16"),
    safety(
      "S7/S19-D16 or D10",
      "With only two darts, shoot the wire between 7 & 19"
    ),
  ],
  40: [practical("D20")],
  41: [
    practical("S9-D16"),
    safety("S17/S3-D12 or D19", "Safety S3 or T3 will leave a one-dart finish"),
  ],
  42: [
    practical("S10-D16"),
    safety(
      "S6/S10-D18 or D16",
      "Shoot for S10 closest to S6. You'll end up with 36 or 32"
    ),
  ],
  43: [
    practical("S11-D16"),
    safety("S3-D20", "S17 or S19 leaves a one-dart finish"),
  ],
  44: [
    practical("S12-D16"),
    safety(
      "S8/S16-D18 or  D14",
      "S8, T8 , S16 or S18, T4, S4 leaves a one-dart finish"
    ),
    safety("S4/S18-D20 or D13"),
  ],
  45: [
    practical(
      "S13-D18",
      "Safety All triples around 13 are safe. 7 or 19 will guarantee a double out"
    ),
    safety("S7/S19-D19 or D13"),
  ],
  46: [
    practical("S14-D16"),
    safety("S6/S10-D20 or D18", "Safety S6 or S10 leaves a one-dart finish"),
  ],
  47: [
    practical("S15-D16"),
    safety(
      "S7/S19-D20 or D14",
      "Safety S7, T7 or S19 will leave a one-dart finish. Beware T19 will bust"
    ),
  ],
  48: [
    practical("S16-D16"),
    safety(
      "S8/S16-D20 or D16",
      "Safety S8, D8, T8, S16, D16 will all leave a one-dart finish. Beware T16 will bust"
    ),
  ],
  49: [
    practical(
      "S9-D20",
      "Avoid S17-D16. Hitting the S3 or S2 will not leave a one-dart finish and T17 will bust"
    ),
  ],
  50: [
    practical(
      "T10-D10",
      "Safety S10, D10, T10, T6, D6 all leave a one-dart finish. S15 leaves 35 and that’s easy to fix with 2 darts. DB only with 1 dart left"
    ),
  ],
  // TODO (from original): "PICK UP FROM HERE"
  51: [practical("S11-D20", "Avoid S19-D16. T19 will Bust")],
  52: [
    practical(
      "S12-D20",
      "Avoid S20-D16. T20 will Bust. T12 is okay too since it will leave D8. Safety S16, D16, T8, D8 all leave a one-dart finish"
    ),
    safety("T16-D2", "Safety S16, D16, T8, D8 all leave a one-dart finish"),
  ],
  53: [
    practical(
      "S13-D20",
      "Safety With 2 darts, S3 or T17 will leave a one-dart finish"
    ),
    safety(
      "S17-D18",
      "Safety With 2 darts, S3 or T17 will leave a one-dart finish"
    ),
  ],
  54: [
    practical("S14-D20"),
    safety(
      "S18-D18",
      "Avoid S18-D18 with 3 darts. T18 will bust. With 2 darts, T18 is good since S4 leaves a safety on the bull."
    ),
  ],
  55: [practical("S15-D20")],
  56: [
    practical(
      "S16-D20",
      "Safety All combinations of 8 or 16 on your first dart leave something good!"
    ),
    alternative("T8 / T16 split"),
  ],
  57: [
    practical(
      "S17-D20",
      "Avoid S19-D19. T19 will bust. Try SB-D16 if you’re well ahead and feeling full of Bull"
    ),
  ],
  58: [practical("S18-D20")],
  59: [practical("S19-D20")],
  60: [practical("S20-D20", "Beware of the dreaded T20!")],

  // 61-70
  61: [
    practical(
      "SB-D18",
      "Safety If you miss the Bull, any number will get you under 60"
    ),
    safety("T11-D14"),
  ],
  62: [practical("T10-D16"), safety("T12-D13")],
  63: [
    practical(
      "T9-D18",
      "Safety S9 leaves a 2 dart 54 finish and a safety on S4. The 2 dart option is okay with 3 darts as well. I know some people that shoot bull first to get 2 darts at D19"
    ),
    safety("T13-D12"),
  ],
  64: [
    practical("T16-D8", "Any 8 / 16 combination is great"),
    safety("T14-D11"),
  ],
  65: [
    practical(
      "SB-D20",
      "If you miss the SB, hopefully you'll hit a S5 or greater. If not, then use the 2 dart safety from this chart."
    ),
    safety("T15-D10"),
  ],
  66: [
    practical(
      "T10-D18",
      "S10 leaves 56. I love 56 since S16, D16, T16, D8, T8 all leave a finish. Only S8 will stop you."
    ),
    safety("T16-D9"),
  ],
  67: [
    practical(
      "T9-D20",
      "Safety S9, S12, S14 will all get you below 60. Avoid T17 with 3 darts since S2 or S3 will force you into a triple or Bull"
    ),
    safety("T17-D8"),
  ],
  68: [
    practical(
      "T16-D10",
      "Safety S8 leaves 60 which leaves a Single-Double finish. No Bull! S20 is popular but S5 or S1 leaves a much harder finish.D18 with 2 darts leaves 32...hmmm"
    ),
    safety("T18-D7"),
  ],
  69: [
    practical("T11-D18", "Avoid! Safeties are scarce here."),
    safety("T19-D6"),
  ],
  70: [
    practical("T18-D8"),
    practical("T10-D20", "Another option is T18-D8"),
    safety("T20-D5", "With two darts left S20 leaves DB"),
  ],

  // 71-80
  71: [
    practical("T13-D16", "2 dart Safety T7 will leave DB"),
    safety("T19-D7"),
  ],
  72: [
    practical(
      "T16-D12",
      "S16 leaves 56! I love 56 since S16, D16, T16, D18, T8 all leave a finish. Only S8 will stop you."
    ),
  ],
  73: [practical("T19-D8")],
  74: [
    practical("T14-D16", "2 dart Safety T8 will leave DB"),
    safety("T16-D13"),
  ],
  75: [practical("T17-D12", "SB-DB")],
  76: [
    practical(
      "T16-D14",
      "T20-D8 is popular with 3 darts but S1 or S5 will force you into a triple to finish. Safety S8 or S7 will get you below 70"
    ),
    safety("T20-D8"),
  ],
  77: [practical("T19-D10")],
  78: [
    practical(
      "T14-D18",
      "T18-D12 is popular but T14 is safer since hitting the S11 or S9 will leave an easier 2 dart finish than S1 or S4"
    ),
  ],
  79: [
    practical(
      "T19-D11",
      "T13-D20 is popular with 3 darts but S13 leaves 66 which is much tougher than 60 with 2 darts"
    ),
    safety("T13-D20"),
  ],
  80: [
    practical("T20-D10"),
    safety(
      "T16-D16",
      "Less practical with 3 darts because hitting S16 leaves 64 and forces you to hit a triple or DB to finish. "
    ),
  ],

  // 81-95
  81: [
    practical("SB-56", "SB leaves 56 which is easier with 2 darts than 62"),
    safety("T19-D12"),
  ],
  82: [
    practical(
      "DB-32",
      "SB leaves 57 which is easier with 2 darts than 68. If you hit the DB, then it's a bonus"
    ),
    safety("T14-D20"),
  ],
  83: [
    practical("SB-58", "SB leaves 58 which is easier with 2 darts than 66"),
    safety("T17-D16"),
  ],
  84: [
    practical("SB-59", "SB leaves 59 which is easier with 2 darts than 64"),
    safety("T20-D12"),
  ],
  85: [
    practical("SB-60", "SB leaves 60 which is easier with 2 darts than 70"),
    safety("T15-D20"),
  ],
  86: [
    practical(
      "T18-D16",
      "SB leaves 61. S18 leaves 68. Equally difficult with 2 darts"
    ),
  ],
  87: [
    practical(
      "T17-D18",
      "SB leaves 62. S17 leaves 70. Equally difficult with 2 darts"
    ),
  ],
  88: [
    practical(
      "T20-D14",
      "SB leaves 63. S20 leaves 68. Equally difficult with 2 darts"
    ),
  ],
  89: [
    practical(
      "T19-D16",
      "SB leaves 64. S19 leaves 70. Equally difficult with 2 darts"
    ),
  ],
  90: [
    practical(
      "T20-D15",
      "The 18's are popular but S18 leaves 72 which forces a triple on the next dart. If you hit S20, then another crack at the T20 will leave you with D5 or DB."
    ),
  ],
  91: [
    practical("SB-66", "S17 leaves 74 and forces a triple on the next dart"),
    safety("T17-D20"),
  ],
  92: [
    practical(
      "SB-67",
      "S20 leaves 72 and forces a triple on the next dart (although T20-D16 is sooooo tempting and worth it if you're hitting T20 consistently)"
    ),
    safety("T20-D16"),
  ],
  93: [
    practical("SB-68", "S19 leaves 74 and forces a triple on the next dart"),
    safety("T19-D18"),
  ],
  94: [
    practical("SB-69", "S18 leaves 76 and forces a triple on the next dart"),
    safety("T18-D20"),
  ],
  95: [
    practical("SB-70", "S19 leaves 76 and forces a triple on the next dart"),
    safety("T19-D19"),
  ],

  // 96-110
  96: [practical("T20-D18", "Same with Two Darts")],
  97: [practical("T19-D20", "Same with Two Darts")],
  98: [practical("T20-D19", "Same with Two Darts")],
  99: [
    practical(
      "T19-42",
      "6/10 safety on the second dart. Refer to the finish for 42."
    ),
    noTwoDartFinish(),
  ],
  100: [
    practical(
      "T20-40",
      "Beware: Hitting S1 on the first of 3 darts is very bad. You can't finish 99 with 2 darts."
    ),
  ],
  101: [
    practical(
      "T20-41",
      "Beware: Never go for T17 with 3 darts since S2 will leave 99. Safety T19 is another option since any version of 7 or 3 leaves a 2 dart finish."
    ),
    safety("T17-DB"),
  ],
  102: [
    practical(
      "T20-42",
      "Safety: S1 or S5 leaves a 2 dart finish. Beware: T1 will leave 99."
    ),
    noTwoDartFinish(),
  ],
  103: [
    practical(
      "T19-46",
      "Safety: Any version of 7 or 3 leaves a 2 dart finish."
    ),
    noTwoDartFinish(),
  ],
  104: [
    practical(
      "T16-56",
      "Safety: S8 and S7 leaves a 2 dart finish that doesn't require a Bull. Whether you hit S16 or T16, you just stay on the 16's. 18 is not a good choice with 3 darts in hand since S1 will stop you in your tracks. T19 is sandwiched between 2 very safe numbers. Any version of 7 or 3 leaves a 2 dart finish but this will require a Bull finish."
    ),
    safety("T18-DB"),
  ],
  105: [
    practical(
      "T20-45",
      "Safety: S1 and S5 leaves a 2 dart finish. Beware: T1 will stop you."
    ),
    noTwoDartFinish(),
  ],
  106: [
    practical("T20-46", "Safety: S5 and T5 leaves a 2 dart finish."),
    noTwoDartFinish(),
  ],
  107: [
    practical(
      "T19-50",
      "Safety: T19-DB. Any version of 7 or 3 leaves a 2 dart finish."
    ),
    safety("T19-DB"),
  ],
  108: [
    practical(
      "T16-60",
      "Safety S8 or S7 to leave a 2 dart finish. Another good option is T18-S18-D18 with safeties of hitting a S1 or S4 on your first dart. S8 is the best miss since it leaves 100."
    ),
    noTwoDartFinish(),
  ],
  109: [
    practical("T20-49", "Safety S5 leaves a 2 dart finish."),
    noTwoDartFinish(),
  ],
  110: [
    practical(
      "T19-53",
      "T20-DB. Debatable. With 3 darts, S5 or S1 will stop you. T19 only has S7 as a danger. It's a matter of 50 or 53 with the last 2 darts."
    ),
    safety("T20-DB"),
  ],

  // 111-119
  111: [practical("T19-54", "Safety: S7 or T7 leaves a 2 dart finish")],
  112: [
    practical(
      "T20-52",
      "Avoid: T5 and D1 are the only safeties on this number. Try not to leave yourself here."
    ),
  ],
  113: [practical("T19-56", "Safety: S3 or T3 leaves a 2 dart finish")],
  114: [
    practical("T19-57", "Safety: S7 or T7 leaves a 2 dart finish."),
    alternative(
      "T18-60",
      "Safety: T18 leaves 60 which leaves a Single-Double finish. No Bull! S20 is popular but S5 or S1 leaves a much harder finish. D18 with 2 darts leaves 32...hmmm"
    ),
  ],
  115: [practical("T20-55", "Safety: S5 or T5 leaves a 2 dart finish")],
  116: [
    practical(
      "T19-S19-40",
      "Safety: T7 or T3 leaves a 2 dart finish. The T19 can happen on the first or second dart."
    ),
  ],
  117: [practical("T19-60", "Safety: S7 leaves a 2 dart finish")],
  118: [
    practical(
      "T20-58",
      "Avoid: T18 leaves 64 which forces a triple or DB to finish. 58 is much easier with 2 darts."
    ),
  ],
  119: [
    practical(
      "T19-62",
      "Safety: T3 leaves a 2 dart finish. Avoid: S20 leaves 99!"
    ),
  ],

  // 120-130
  120: [practical("T20-60", "Safety: S20 leaves a 2 dart finish")],
  121: [
    practical("T20-61", "Safety: All 3 options leave a 2 dart finish"),
    alternative(
      "SB-96 / T17-70",
      "Safety: All 3 options leave a 2 dart finish"
    ),
  ],
  122: [practical("T18-68", "Safety: S18 leaves a 2 dart finish")],
  123: [practical("T19-66", "Safety: S19 leaves a 2 dart finish")],
  124: [practical("T20-64", "Safety: S20 leaves a 2 dart finish")],
  125: [
    practical(
      "SB-100",
      "Safety: S18 or SB leaves a 2 dart finish. Taking the T18 option forces you to hit 2 triples to finish this number."
    ),
    alternative("T18-71", "Safety: S18 leaves a 2 dart finish."),
  ],
  126: [practical("T19-69", "Safety: S19 leaves a 2 dart finish")],
  127: [practical("T20-67", "Safety: S20 leaves a 2 dart finish")],
  128: [practical("T18-74", "Safety: S18 leaves a 2 dart finish.")],
  129: [
    practical("T19-72", "Safety: S19 or SB leaves a 2 dart finish."),
    alternative("SB-104", "Safety: S19 or SB leaves a 2 dart finish."),
  ],
  130: [practical("T20-70", "Safety: S20 leaves a 2 dart finish")],

  // 131-140
  131: [practical("T19-74", "Safety: T7 leaves a 2 dart out")],
  132: [
    practical("DB-82", "Safety: SB leaves an easier 2 dart finish than S20"),
    alternative("T20-72", "Safety: SB leaves an easier 2 dart finish than S20"),
  ],
  133: [practical("T20-73")],
  134: [practical("T20-74")],
  135: [
    practical("DB-85", "Safety: SB leaves a 2 dart finish. S20 doesn't."),
    alternative("T20-75", "Safety: SB leaves a 2 dart finish. S20 doesn't."),
  ],
  136: [practical("T20-76")],
  137: [practical("T20-77")],
  138: [
    practical("T20-78", "Both good choices"),
    alternative("T19-T19-D12", "Both good choices"),
  ],
  139: [practical("T20-79"), alternative("T19-82")],
  140: [practical("T20-80")],

  // 141-158
  141: [practical("T20-81"), alternative("T19-84")],
  142: [practical("T20-82"), alternative("T19-T19-D14")],
  143: [practical("T20-83"), alternative("T19-86")],
  144: [practical("T20-84"), alternative("T19-87")],
  145: [practical("T20-85"), alternative("T19-88")],
  146: [practical("T20-86"), alternative("T19-T19-D16")],
  147: [practical("T20-87"), alternative("T19-90")],
  148: [practical("T20-88"), alternative("T19-91")],
  149: [practical("T20-89"), alternative("T19-92")],
  150: [practical("T20-90"), alternative("T19-T19-D18")],
  151: [practical("T20-91"), alternative("T19-94")],
  152: [practical("T20-92"), alternative("T19-T19-D19", "If you love 19's")],
  153: [practical("T20-93"), alternative("T19-96")],
  154: [practical("T20-94"), alternative("T19-97")],
  155: [practical("T20-95"), alternative("T19-98")],
  156: [
    practical(
      "T20-96",
      "Avoid: T19 will leave 99 and can't be finished with 2 darts."
    ),
  ],
  157: [practical("T20-97"), alternative("T19-100")],
  158: [
    practical(
      "T20-98",
      "Avoid: T19 will leave 101 which means that this finish would be T19-T17-DB."
    ),
  ],

  // 159-170
  159: [professional("Impossible")],
  160: [professional("T20-T20-D20")],
  161: [professional("T20-T17-DB")],
  162: [professional("Impossible")],
  163: [professional("Impossible")],
  164: [professional("T20-T18-DB"), alternative("T19-T19-DB")],
  165: [professional("Impossible")],
  166: [professional("Impossible")],
  167: [professional("T20-T19-DB")],
  168: [professional("Impossible")],
  169: [professional("Impossible")],
  170: [
    professional(
      "T20-T20-DB",
      "The highest finish possible and coveted as a significant accomplishment."
    ),
  ],
};
