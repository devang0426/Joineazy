import { formatDate } from "../../utils/dates.js";
import Badge from "../ui/Badge.jsx";

// For group work every member shows the leader's acknowledgment, with who made it.
export default function StudentsView({ students, type }) {
  return (
    <div className="overflow-x-auto bg-surface">
      <table className="w-full text-left">
        <thead className="border-b border-line text-sm text-muted">
          <tr>
            <th className="px-4 py-3 font-medium">Student</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium">Group</th>
            <th className="px-4 py-3 font-medium">Acknowledged on</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {students.map((student) => (
            <tr key={student.id} data-flip-id={`student-${student.id}`}>
              <td className="px-4 py-3">
                {student.name}
                <span className="block text-sm text-muted">{student.studentId}</span>
              </td>
              <td className="px-4 py-3">
                <Badge status={student.status} />
              </td>
              <td className="px-4 py-3">{student.groupName ?? "No group"}</td>
              <td className="px-4 py-3 text-sm whitespace-nowrap text-muted">
                {student.acknowledgedAt ? formatDate(student.acknowledgedAt) : "Not yet"}
                {type === "group" && student.acknowledgedBy && (
                  <span className="block">by {student.acknowledgedBy}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
