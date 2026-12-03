// Versioned resident individual tax rules. YA 2026 inputs are based on the cited rate and relief schedules.
window.MYTAX_RULES = {
  2025: {
    brackets: [
      [5000, 0], [20000, 0.01], [35000, 0.03], [50000, 0.06], [70000, 0.11],
      [100000, 0.19], [400000, 0.25], [600000, 0.26], [2000000, 0.28], [Infinity, 0.30]
    ],
    personalRebateThreshold: 35000,
    personalRebate: 400,
    spouseRebate: 400,
    reliefCaps: {
      personal: 9000,
      parents: 8000,
      supportEquipment: 6000,
      disabledSelf: 7000,
      education: 7000,
      medicalTreatment: 10000,
      medicalCheck: 1000,
      childSpecialNeeds: 6000,
      lifestyle: 2500,
      sports: 1000,
      breastfeeding: 1000,
      childcare: 3000,
      sspn: 8000,
      spouse: 4000,
      disabledSpouse: 6000,
      epf: 4000,
      lifeInsurance: 3000,
      epfAndLifeCombined: 7000,
      prs: 3000,
      educationInsurance: 4000,
      socso: 350,
      evCompost: 2500,
      firstHome: 7000
    }
  },
  2026: {
    brackets: [
      [5000, 0], [20000, 0.01], [35000, 0.03], [50000, 0.06], [70000, 0.11],
      [100000, 0.19], [400000, 0.25], [600000, 0.26], [2000000, 0.28], [Infinity, 0.30]
    ],
    personalRebateThreshold: 35000,
    personalRebate: 400,
    spouseRebate: 400,
    reliefCaps: {
      personal: 9000,
      parents: 8000,
      supportEquipment: 6000,
      disabledSelf: 7000,
      education: 7000,
      medicalTreatment: 10000,
      medicalCheck: 1000,
      childSpecialNeeds: 10000,
      medicalCombined: 10000,
      lifestyle: 2500,
      sports: 1000,
      breastfeeding: 1000,
      childcare: 3000,
      sspn: 8000,
      spouse: 4000,
      disabledSpouse: 6000,
      epf: 4000,
      lifeInsurance: 3000,
      epfAndLifeCombined: 7000,
      prs: 3000,
      educationInsurance: 4000,
      socso: 350,
      evCompost: 2500,
      domesticTourism: 1000,
      firstHome: 7000
    }
  }
};
