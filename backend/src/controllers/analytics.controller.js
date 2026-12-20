import { getCompletionByAssignment, getCompletionByGroup, getTotals } from "../queries/analytics.queries.js";

export async function getAnalytics(req, res) {
  const [totals, byAssignment, byGroup] = await Promise.all([
    getTotals(),
    getCompletionByAssignment(),
    getCompletionByGroup(),
  ]);
  res.json({ totals, byAssignment, byGroup });
}
