export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="status-panel error-panel" role="alert">
      <p>Unable to load posts.</p>
      <span className="error-detail">{message}</span>
      {onRetry && <button className="retry-button" onClick={onRetry}>Try again</button>}
    </div>
  );
}
