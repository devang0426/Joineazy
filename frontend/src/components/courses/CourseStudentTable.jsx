export default function CourseStudentTable({ students, assignmentCount }) {
  if (students.length === 0) return <p className="text-muted">No students are enrolled yet.</p>;

  return (
    <div className="overflow-x-auto bg-surface">
      <table className="w-full text-left">
        <thead className="border-b border-line text-sm text-muted">
          <tr>
            <th className="px-4 py-3 font-medium">Student</th>
            <th className="px-4 py-3 font-medium">Group</th>
            <th className="px-4 py-3 font-medium">Acknowledged</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {students.map((student) => (
            <tr key={student.id}>
              <td className="px-4 py-3">
                {student.name}
                <span className="block text-sm text-muted">{student.studentId}</span>
              </td>
              <td className="px-4 py-3">{student.groupName ?? <span className="text-muted">No group</span>}</td>
              <td className="px-4 py-3 whitespace-nowrap">
                {student.acknowledgedCount} of {assignmentCount}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
