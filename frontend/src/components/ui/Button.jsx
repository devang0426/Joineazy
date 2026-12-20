const variants = {
  primary: "bg-accent text-chalk hover:bg-accent-dark",
  bright: "bg-marigold text-ink hover:bg-chalk",
  secondary: "border-2 border-accent bg-surface text-accent hover:bg-page",
  danger: "border-2 border-error bg-surface text-error hover:bg-error-soft",
};

// Pass `as` to make a link that looks like a button: <Button as={Link} to="/group">
export default function Button({ as: Element = "button", variant = "primary", className = "", ...props }) {
  return (
    <Element
      className={`inline-flex items-center justify-center gap-2 rounded-sm px-4 py-2 font-semibold disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
