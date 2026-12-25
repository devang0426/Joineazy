// A row of choices where one is always selected. An option is a string, or
// { value, label } when the text on the button differs from the value.
export default function ButtonGroup({ label, options, value, onChange }) {
  return (
    <div role="group" aria-label={label} className="inline-flex flex-wrap rounded-sm bg-surface p-1">
      {options.map((option) => {
        const { value: optionValue, label: optionLabel } =
          typeof option === "string" ? { value: option, label: option } : option;
        return (
          <button
            key={optionValue}
            type="button"
            aria-pressed={optionValue === value}
            onClick={() => onChange(optionValue)}
            className={`rounded-sm px-3 py-1.5 font-semibold ${
              optionValue === value ? "bg-marigold text-ink" : "text-muted hover:text-ink"
            }`}
          >
            {optionLabel}
          </button>
        );
      })}
    </div>
  );
}
