const variants = {
  primary: "bg-accent text-white hover:bg-accent-dark",
  secondary: "border border-line bg-surface text-ink hover:bg-page",
  danger: "border border-line bg-surface text-error hover:bg-error-soft",
};

// Pass `as` to make a link that looks like a button: <Button as={Link} to="/group">
export default function Button({ as: Element = "button", variant = "primary", className = "", ...props }) {
  return (
    <Element
      className={`inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 font-medium disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
