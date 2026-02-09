import { Link } from "react-router-dom";
import { formatGmd } from "../lib/format.js";

function BookCard({ book, actionLabel = "View" }) {
  return (
    <div className="book-card">
      <div className="book-cover">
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
