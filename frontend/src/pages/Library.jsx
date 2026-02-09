import { useEffect, useState } from "react";
import BookCard from "../components/BookCard.jsx";
import { demoBooks } from "../lib/demoData.js";
import { listLibraryBooks } from "../lib/booksApi.js";
import { useCurrentUser } from "../lib/useCurrentUser.js";

function Library() {
  const { user } = useCurrentUser();
  const [books, setBooks] = useState(demoBooks);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    if (!user?.$id) return undefined;

    listLibraryBooks(user.$id)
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

  return (
    <section className="section">
      <h2 className="section-title">My Library</h2>
      <p className="section-subtitle">Access everything you have purchased or saved.</p>
      {loading && <p>Loading your library...</p>}
      <div className="grid grid-3">
        {books.map((book) => (
          <BookCard key={book.id} book={book} actionLabel="Read" />
        ))}
      </div>
    </section>
  );
}

export default Library;
