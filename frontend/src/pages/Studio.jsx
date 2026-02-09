import { Link } from "react-router-dom";
import StatCard from "../components/StatCard.jsx";
import BookCard from "../components/BookCard.jsx";
import { demoBooks, demoStats } from "../lib/demoData.js";

function Studio() {
  return (
    <section className="section">
      <div className="card-row" style={{ marginBottom: "24px" }}>
        <div>
          <h2 className="section-title">Creator Studio</h2>
          <p className="section-subtitle">Track drafts, review status, and sales performance.</p>
        </div>
        <Link className="btn btn-primary" to="/studio/new">Create new book</Link>
      </div>

      <div className="grid grid-3">
        {demoStats.map((stat) => (
          <StatCard key={stat.label} label={stat.label} value={stat.value} />
        ))}
      </div>

      <div className="section">
        <h3 className="section-title">Your titles</h3>
        <div className="grid grid-3">
          {demoBooks.map((book) => (
            <BookCard key={book.id} book={book} actionLabel="Edit" />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Studio;
