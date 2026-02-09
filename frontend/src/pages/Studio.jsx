import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import StatCard from "../components/StatCard.jsx";
import BookCard from "../components/BookCard.jsx";
import { demoBooks, demoStats } from "../lib/demoData.js";
import { listCreatorBooks } from "../lib/booksApi.js";
import { useCurrentUser } from "../lib/useCurrentUser.js";

function buildStats(books) {
  const drafts = books.filter((book) => book.status === "draft").length;
  const pending = books.filter((book) => book.status === "pending_review").length;
  return [
    { label: "Drafts", value: `${drafts}` },
    { label: "Pending Review", value: `${pending}` },
    { label: "Titles", value: `${books.length}` }
  ];
}

function Studio() {
  const { user } = useCurrentUser();
  const [books, setBooks] = useState(demoBooks);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    if (!user?.$id) return undefined;

    listCreatorBooks(user.$id)
      .then((data) => {
        if (active) setBooks(data);
      })
      .catch(() => {
        if (active) setBooks(demoBooks);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [user]);

  const stats = useMemo(() => {
    if (loading) return demoStats;
    return buildStats(books);
  }, [books, loading]);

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
        {stats.map((stat) => (
          <StatCard key={stat.label} label={stat.label} value={stat.value} />
        ))}
      </div>

      <div className="section">
        <h3 className="section-title">Your titles</h3>
        {loading && <p>Loading your drafts...</p>}
        <div className="grid grid-3">
          {books.map((book) => (
            <BookCard key={book.id} book={book} actionLabel="Edit" />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Studio;
