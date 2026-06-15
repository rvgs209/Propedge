export function analyzePatterns(gameLogs: any[]) {

  // Bounce Back Detector

  let opportunities = 0;
  let successes = 0;

  for (let i = 0; i < gameLogs.length - 1; i++) {

    if (gameLogs[i].hits === 0) {

      opportunities++;

      if (gameLogs[i + 1].hits > 0) {
        successes++;
      }

    }

  }

  const bounceBackRate =
    opportunities > 0
      ? Math.round(
          (successes / opportunities) * 100
        )
      : 0;


  // Double Slump Detector

  let doubleSlumpOpportunities = 0;
  let doubleSlumpSuccesses = 0;
  let doubleSlumpNextGameHits = 0;

  for (let i = 0; i < gameLogs.length - 2; i++) {

    if (
      gameLogs[i].hits === 0 &&
      gameLogs[i + 1].hits === 0
    ) {

      doubleSlumpOpportunities++;

      const nextGameHits =
        gameLogs[i + 2].hits;

      doubleSlumpNextGameHits +=
        nextGameHits;

      if (nextGameHits > 0) {
        doubleSlumpSuccesses++;
      }

    }

  }

  const doubleSlumpRate =
    doubleSlumpOpportunities > 0
      ? Math.round(
          (
            doubleSlumpSuccesses /
            doubleSlumpOpportunities
          ) * 100
        )
      : 0;

  const doubleSlumpAverageHits =
    doubleSlumpOpportunities > 0
      ? (
          doubleSlumpNextGameHits /
          doubleSlumpOpportunities
        ).toFixed(2)
      : "0";
let currentHitStreak = 0;

for (
  let i = gameLogs.length - 1;
  i >= 0;
  i--
) {
  if (gameLogs[i].hits > 0) {
    currentHitStreak++;
  } else {
    break;
  }
}

let currentMissStreak = 0;

for (
  let i = gameLogs.length - 1;
  i >= 0;
  i--
) {
  if (gameLogs[i].hits === 0) {
    currentMissStreak++;
  } else {
    break;
  }
}
let alternations = 0;
let comparisons = 0;

for (let i = 0; i < gameLogs.length - 1; i++) {

  const currentGood =
    gameLogs[i].hits > 0;

  const nextGood =
    gameLogs[i + 1].hits > 0;

  comparisons++;

  if (currentGood !== nextGood) {
    alternations++;
  }

}

const alternatingConfidence =
  comparisons > 0
    ? Math.round(
        (alternations / comparisons) * 100
      )
    : 0;
    let topPattern = {
  name: "Bounce Back",
  confidence: bounceBackRate,
};

if (
  doubleSlumpRate >
  topPattern.confidence
) {
  topPattern = {
    name: "Double Slump Recovery",
    confidence: doubleSlumpRate,
  };
}

if (
  alternatingConfidence >
  topPattern.confidence
) {
  topPattern = {
    name: "Alternating Pattern",
    confidence: alternatingConfidence,
  };
}
  return {
    topPattern,
streaks: {
  currentHitStreak,
  currentMissStreak,
},
    bounceBack: {
      opportunities,
      successes,
      rate: bounceBackRate,
    },

    doubleSlump: {
      opportunities:
        doubleSlumpOpportunities,

      successes:
        doubleSlumpSuccesses,

      rate:
        doubleSlumpRate,

      averageHits:
        doubleSlumpAverageHits,
    },
    alternating: {
  alternations,
  comparisons,
  confidence:
    alternatingConfidence,
},

  };
}