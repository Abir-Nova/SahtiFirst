// whoGuidelines.ts
// fetch WHO ICD-11 condition data
// TODO: wire up in production

export async function getWHOGuidelines(conditionId: string) {
  // MOCK for hackathon
  return {
    id: conditionId,
    guideline: "Standard care recommended based on WHO guidelines."
  };
}
