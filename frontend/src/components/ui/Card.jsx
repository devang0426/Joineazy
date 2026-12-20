export default function Card({ className = "", children }) {
  return (
    <div className={`cut-corner bg-surface p-5 md:p-6 ${className}`}>
      {children}
    </div>
  );
}
