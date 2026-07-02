export function groupRecommendations(recommendations = []) {
  const groups = recommendations.reduce((acc, recommendation) => {
    const service = recommendation.service || "CUSTOM";

    if (!acc[service]) {
      acc[service] = {
        service,
        title: recommendation.title || "Doctor Recommendation",
        status: recommendation.status,
        priority: recommendation.priority,
        clinicalReason: recommendation.clinicalReason,
        notes: recommendation.notes,
        recommendations: [],
        items: [],
        itemCount: 0,
      };
    }

    acc[service].recommendations.push(recommendation);

    const items = recommendation.items || [];
    const existing = new Set(
  acc[service].items.map((i) => i.name)
);

items.forEach((item) => {
  if (!existing.has(item.name)) {
    existing.add(item.name);
    acc[service].items.push(item);
  }
});
    acc[service].itemCount = acc[service].items.length;

    if (!acc[service].clinicalReason && recommendation.clinicalReason) {
      acc[service].clinicalReason = recommendation.clinicalReason;
    }

    if (!acc[service].notes && recommendation.notes) {
      acc[service].notes = recommendation.notes;
    }

    return acc;
  }, {});

  return Object.values(groups);
}
