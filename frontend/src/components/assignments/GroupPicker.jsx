const options = [
  { value: "all", label: "All students" },
  { value: "groups", label: "Specific groups" },
];

// Lets the professor choose all students, or tick groups from a list.
export default function GroupPicker({ groups, assignedTo, onAssignedToChange, selectedIds = [] }) {
  return (
    <fieldset>
      <legend className="mb-1 text-sm font-medium">Assign to</legend>
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        {options.map(({ value, label }) => (
          <label key={value} className="flex items-center gap-2">
            <input
              type="radio"
              name="assignedTo"
              checked={assignedTo === value}
              onChange={() => onAssignedToChange(value)}
            />
            {label}
          </label>
        ))}
      </div>

      {assignedTo === "groups" && (
        <div className="mt-3 max-h-56 space-y-2 overflow-y-auto rounded-sm border-2 border-line p-3">
          {groups.length === 0 && <p className="text-sm text-muted">No groups yet. Students create their own.</p>}
          {groups.map((group) => (
            <label key={group.id} className="flex items-center gap-2">
              <input type="checkbox" name="groupIds" value={group.id} defaultChecked={selectedIds.includes(group.id)} />
              <span className="min-w-0 break-words">{group.name}</span>
              <span className="text-sm whitespace-nowrap text-muted">
                {group.memberCount} {group.memberCount === 1 ? "member" : "members"}
              </span>
            </label>
          ))}
        </div>
      )}
    </fieldset>
  );
}
