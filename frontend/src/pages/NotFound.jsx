import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="section">
      <h2 className="section-title">Page not found</h2>
      <p className="section-subtitle">The page you are looking for does not exist.</p>
      <Link className="btn btn-primary" to="/">Back to home</Link>
    </section>
  );
}

export default NotFound;
