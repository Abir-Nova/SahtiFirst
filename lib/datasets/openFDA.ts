// openFDA.ts
// Connect to: https://api.fda.gov/drug/label.json
// Docs: https://open.fda.gov/apis/
// TODO: wire up in production

export async function getDrugInfo(drugName: string) {
  // MOCK for hackathon
  return {
    name: drugName,
    warnings: ["Consult your doctor before use"],
    interactions: []
  };
}
