const variants = {
  primary: "bg-accent text-white hover:bg-accent-dark",
  secondary: "border border-line bg-surface text-ink hover:bg-page",
  danger: "border border-line bg-surface text-error hover:bg-error-soft",
};

export default function Button({ variant = "primary", className = "", ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 font-medium disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
