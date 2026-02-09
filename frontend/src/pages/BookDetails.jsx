import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import AudioPlayer from "../components/AudioPlayer.jsx";
import { demoBooks, demoChapters } from "../lib/demoData.js";
import { formatGmd } from "../lib/format.js";
import { getBookDetails } from "../lib/booksApi.js";

function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(demoBooks[0]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    if (!id) return undefined;

    getBookDetails(id)
      .then((data) => {
        if (active) setBook(data.book);
      })
      .catch(() => {
        if (active) {
          const fallback = demoBooks.find((item) => item.id === id) || demoBooks[0];
          setBook(fallback);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (!book) return null;

  const coverStyle = book.coverUrl
    ? {
        backgroundImage: `url(${book.coverUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }
    : undefined;

  return (
    <section className="section">
      <div className="grid grid-2">
        <div className="panel">
          <div className="book-cover" style={{ minHeight: "220px", ...coverStyle }}>
            <span className="pill">{book.format}</span>
            <div>{book.cover}</div>
          </div>
        </div>
        <div className="panel">
          <p className="pill">{book.status}</p>
          <h2 className="section-title">{book.title}</h2>
          <p className="section-subtitle">By {book.author}</p>
          <p style={{ marginBottom: "16px" }}>{book.description}</p>
          <div className="card-row" style={{ marginBottom: "16px" }}>
            <strong>{formatGmd(book.price)}</strong>
            <span>Currency: {book.currency}</span>
          </div>
          <div className="nav-actions">
            <Link className="btn btn-primary" to={`/checkout/${book.id}`}>Buy now</Link>
            <Link className="btn btn-ghost" to="/library">Add to library</Link>
          </div>
        </div>
      </div>

      {loading && <p style={{ marginTop: "16px" }}>Loading details...</p>}

      {book.format === "audiobook" && (
        <div className="section">
          <h3 className="section-title">Listen to sample chapters</h3>
          <AudioPlayer chapters={demoChapters} />
        </div>
      )}

      <div className="section">
        <h3 className="section-title">About this book</h3>
        <div className="panel">
          <p>
            {book.description ||
              "Your full ebook content and reader preview will live here. This block is ready to render Appwrite content once collections are connected."}
          </p>
        </div>
      </div>
    </section>
  );
}

export default BookDetails;
