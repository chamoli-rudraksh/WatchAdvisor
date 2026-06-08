import watches from '../data/watches.json';

export const getRecommendations = (answers) => {
  const scoredWatches = watches.map(watch => {
    let score = 50; // Base score
    let matchReasons = [];

    // Budget matching (simplified logic)
    if (answers.budget === 'under_10k' && watch.price <= 10000) {
      score += 20;
      matchReasons.push("Fits perfectly within your budget.");
    } else if (answers.budget === '10k_12k' && watch.price > 10000 && watch.price <= 12000) {
      score += 20;
      matchReasons.push("Matches your ideal budget range.");
    } else if (answers.budget === '12k_15k' && watch.price > 12000 && watch.price <= 15000) {
      score += 20;
      matchReasons.push("In your premium budget tier.");
    } else if (answers.budget === '15k_plus' && watch.price > 15000) {
      score += 20;
      matchReasons.push("Premium choice for your budget.");
    }

    // Wrist matching
    if (answers.wristSize === 'small' && watch.caseSize <= 39) {
      score += 15;
      matchReasons.push("Perfect size for smaller wrists.");
    } else if (answers.wristSize === 'medium' && watch.caseSize >= 38 && watch.caseSize <= 41) {
      score += 15;
      matchReasons.push("Versatile size for medium wrists.");
    } else if (answers.wristSize === 'large' && watch.caseSize >= 40) {
      score += 15;
      matchReasons.push("Substantial presence for larger wrists.");
    }

    // Maintenance matching
    if (answers.maintenance === watch.maintenanceLevel || (answers.maintenance === 'enthusiast')) {
      score += 15;
      matchReasons.push(`Aligns with your maintenance comfort level (${watch.maintenanceLevel}).`);
    }

    // Lifestyle/Style
    if (watch.lifestyle.includes(answers.lifestyle) || watch.lifestyle.includes("other")) {
       score += 10;
       matchReasons.push("Matches your lifestyle.");
    }
    
    if (watch.style.includes(answers.purpose) || watch.style.includes("daily")) {
       score += 10;
       matchReasons.push(`Suitable for ${answers.purpose?.replace('_', ' ') || 'your intended use'}.`);
    }

    return {
      ...watch,
      matchScore: Math.min(99, score),
      reasons: matchReasons
    };
  });

  return scoredWatches.sort((a, b) => b.matchScore - a.matchScore).slice(0, 3);
};
