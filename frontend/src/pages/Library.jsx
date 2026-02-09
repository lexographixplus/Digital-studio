import BookCard from "../components/BookCard.jsx";
import { demoBooks } from "../lib/demoData.js";

function Library() {
  return (
    <section className="section">
      <h2 className="section-title">My Library</h2>
      <p className="section-subtitle">Access everything you have purchased or saved.</p>
      <div className="grid grid-3">
        {demoBooks.map((book) => (
          <BookCard key={book.id} book={book} actionLabel="Read" />
        ))}
      </div>
    </section>
  );
}

export default Library;
