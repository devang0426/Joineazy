// Works for the logged-in student and for any other group member.
export function getStatus(confirmedAt, dueDate) {
  const due = new Date(dueDate);

  if (confirmedAt) return new Date(confirmedAt) > due ? "Late" : "Submitted";
  return new Date() > due ? "Overdue" : "Pending";
}
