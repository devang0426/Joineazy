// A row of choices where one is always selected.
export default function ButtonGroup({ label, options, value, onChange }) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-sm bg-surface p-1">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === value}
          onClick={() => onChange(option)}
          className={`rounded-sm px-3 py-1.5 font-semibold ${
            option === value ? "bg-marigold text-ink" : "text-muted hover:text-ink"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
