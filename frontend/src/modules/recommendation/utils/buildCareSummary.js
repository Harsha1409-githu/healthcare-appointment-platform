export function buildCareSummary(groupedRecommendations = []) {
  return groupedRecommendations.map((group) => {
    const service = group.service;

    switch (service) {
      case "LAB_TEST":
        return {
          ...group,
          title: "Laboratory",
          subtitle: `${group.itemCount} Tests Recommended`,
          action: "Book Tests",
          route: "/patient/lab-tests",
        };

      case "RADIOLOGY":
        return {
          ...group,
          title: "Radiology",
          subtitle: `${group.itemCount} Scan${
            group.itemCount > 1 ? "s" : ""
          } Recommended`,
          action: "Book Scan",
          route: "/patient/radiology",
        };

      case "REFERRAL":
        return {
          ...group,
          title: "Specialist Referral",
          subtitle: `${group.itemCount} Referral`,
          action: "Book Appointment",
          route: "/doctors",
        };

      case "VACCINATION":
        return {
          ...group,
          title: "Vaccination",
          subtitle: `${group.itemCount} Vaccine${
            group.itemCount > 1 ? "s" : ""
          }`,
          action: "Book Vaccine",
          route: "/patient/vaccinations",
        };

      default:
        return {
          ...group,
          title: "Doctor Recommendation",
          subtitle: `${group.itemCount} Recommendation${
            group.itemCount > 1 ? "s" : ""
          }`,
          action: "View",
          route: "/patient/recommendations",
        };
    }
  });
}