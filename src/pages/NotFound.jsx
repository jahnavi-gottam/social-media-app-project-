import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="status-panel">
      <h2>Page not found</h2>
      <Link className="back-link" to="/">Go to home</Link>
    </div>
  );
}
