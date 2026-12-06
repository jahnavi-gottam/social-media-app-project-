import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="topbar">
      <Link to="/" className="brand">Social Media App</Link>
    </header>
  );
}
