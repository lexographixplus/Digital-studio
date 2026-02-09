import { Link } from "react-router-dom";
import { formatGmd } from "../lib/format.js";

function BookCard({ book, actionLabel = "View" }) {
  const coverStyle = book.coverUrl
    ? {
        backgroundImage: `url(${book.coverUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }
    : undefined;

  return (
    <div className="book-card">
      <div className="book-cover" style={coverStyle}>
        <span className="pill">{book.format}</span>
        <div>{book.cover}</div>
      </div>
      <div>
        <h3>{book.title}</h3>
        <p>{book.author}</p>
      </div>
      <div className="card-row">
        <strong>{formatGmd(book.price)}</strong>
        <Link className="btn btn-ghost" to={`/book/${book.id}`}>
          {actionLabel}
        </Link>
      </div>
    </div>
  );
}

export default BookCard;
