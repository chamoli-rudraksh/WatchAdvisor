export const calculateScores = (answers) => {
  let readinessScore = 0;
  let maxScore = 0;
  const risks = [];
  const avoidedMistakes = [];
  let profile = [];

  // Maintenance
  if (answers.maintenance === 'minimal') {
    risks.push("Mechanical watches stop when not worn.");
    risks.push("You will need to manually set the time if it stops.");
  } else if (answers.maintenance === 'enthusiast') {
    readinessScore += 20;
    profile.push("You appreciate the mechanical nature of traditional watches.");
  } else {
    readinessScore += 10;
  }
  maxScore += 20;

  // Knowledge
  if (answers.knowledge_power === 'yes') readinessScore += 15;
  if (answers.knowledge_owned === 'yes' || answers.knowledge_owned === 'expert') readinessScore += 15;
  if (answers.knowledge_power === 'no') risks.push("You may be surprised by the short power reserve (usually ~40 hours).");
  maxScore += 30;

  // Wrist Size
  if (answers.wristSize === 'small') {
    risks.push("Large watches (>40mm) may feel oversized on your wrist.");
    avoidedMistakes.push("Choosing oversized watches");
  } else if (answers.wristSize === 'large') {
    risks.push("Smaller watches (<38mm) might look disproportionate.");
  }
  
  // Budget
  if (answers.budget === 'under_10k') {
    risks.push("Entry-level mechanicals might have lower accuracy.");
    avoidedMistakes.push("Buying above comfort budget");
  }

  // Purpose/Lifestyle
  if (answers.purpose === 'daily') {
    profile.push("You value practicality and versatility.");
    profile.push("You are likely to wear your watch 4-5 times per week.");
    avoidedMistakes.push("Choosing style over practicality");
  } else if (answers.purpose === 'special') {
    profile.push("You see watches as statement pieces for specific occasions.");
  }

  const normalizedScore = Math.min(100, Math.max(0, Math.round((readinessScore / maxScore) * 100) + 40)); // Baseline 40 for completion

  return {
    readinessScore: normalizedScore,
    risks: [...new Set(risks)],
    avoidedMistakes: [...new Set(avoidedMistakes)],
    profile: [...new Set(profile)]
  };
};
