import BookCard from "../components/BookCard.jsx";
import { demoBooks } from "../lib/demoData.js";

function Marketplace() {
  return (
    <section className="section">
      <h2 className="section-title">Marketplace</h2>
      <p className="section-subtitle">Discover approved ebooks and audiobooks from Gambian creators.</p>
      <div className="panel" style={{ marginBottom: "24px" }}>
        <input className="input" placeholder="Search by title or creator" />
      </div>
      <div className="grid grid-3">
        {demoBooks.map((book) => (
          <BookCard key={book.id} book={book} actionLabel="Open" />
        ))}
      </div>
    </section>
  );
}

export default Marketplace;
