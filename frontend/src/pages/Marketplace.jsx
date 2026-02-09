import { useEffect, useState } from "react";
import BookCard from "../components/BookCard.jsx";
import { demoBooks } from "../lib/demoData.js";
import { listMarketplaceBooks } from "../lib/booksApi.js";

function Marketplace() {
  const [books, setBooks] = useState(demoBooks);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    listMarketplaceBooks()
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
  }, []);

  return (
    <section className="section">
      <h2 className="section-title">Marketplace</h2>
      <p className="section-subtitle">Discover approved ebooks and audiobooks from Gambian creators.</p>
      <div className="panel" style={{ marginBottom: "24px" }}>
        <input className="input" placeholder="Search by title or creator" />
      </div>
      {loading && <p>Loading titles...</p>}
      <div className="grid grid-3">
        {books.map((book) => (
          <BookCard key={book.id} book={book} actionLabel="Open" />
        ))}
      </div>
    </section>
  );
}

export default Marketplace;
