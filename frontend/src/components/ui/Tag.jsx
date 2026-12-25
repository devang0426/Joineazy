// A quiet label for facts that are not a status, such as "Group" or "Leader".
export default function Tag({ icon: Icon, children }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-sm border border-line bg-page px-2 py-0.5 text-sm font-semibold whitespace-nowrap">
      {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
      {children}
    </span>
  );
}
