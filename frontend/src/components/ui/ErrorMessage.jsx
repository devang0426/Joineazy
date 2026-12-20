export default function ErrorMessage({ message }) {
  if (!message) return null;

  return (
    <p role="alert" className="text-sm text-error">
      {message}
    </p>
  );
}
