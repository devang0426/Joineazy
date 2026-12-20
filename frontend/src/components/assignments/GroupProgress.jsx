import Badge from "../ui/Badge.jsx";
import ProgressBar from "../ui/ProgressBar.jsx";

export default function GroupProgress({ members }) {
  // A student without a group has no group progress to show.
  if (members.length === 0) return null;

  const confirmedCount = members.filter((member) => member.confirmedAt).length;

  return (
    <div className="space-y-2">
      <ProgressBar label="Group progress" value={confirmedCount} total={members.length} />
      {confirmedCount === members.length && <Badge status="Completed" />}
    </div>
  );
}
