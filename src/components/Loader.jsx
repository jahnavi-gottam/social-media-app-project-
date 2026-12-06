export default function Loader() {
  return (
    <div className="status-panel" role="status" aria-live="polite">
      <span className="spinner" />
      <p>Loading posts...</p>
    </div>
  );
}
