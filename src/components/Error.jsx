export default function Error({ msg }) {
  return (
    <p className="error">
      <span>⛔️</span> {msg}
    </p>
  );
}
