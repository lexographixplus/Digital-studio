import { useState } from "react";
import { useNavigate } from "react-router-dom";

function BookEditor({ mode }) {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(120);
  const [status, setStatus] = useState("draft");

  const handlePublish = () => {
    setStatus("pending_review");
    setTimeout(() => {
      navigate("/studio");
    }, 900);
  };

  return (
    <section className="section">
      <h2 className="section-title">{mode === "edit" ? "Edit book" : "Create new book"}</h2>
      <p className="section-subtitle">Draft your content and submit for review when ready.</p>

      <div className="grid grid-2">
        <div className="panel">
          <div className="form-grid">
            <div>
              <label>Title</label>
              <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <div>
              <label>Description</label>
              <textarea
                className="input textarea"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div>
              <label>Price (GMD)</label>
              <input
                className="input"
                type="number"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
              />
            </div>
            <div>
              <label>Cover</label>
              <input className="input" type="file" />
            </div>
            <div className="nav-actions">
              <button className="btn btn-ghost" type="button">Save draft</button>
              <button className="btn btn-primary" type="button" onClick={handlePublish}>
                Publish for review
              </button>
            </div>
          </div>
        </div>
        <div className="panel">
          <p className="pill">Status: {status}</p>
          <h3 style={{ margin: "16px 0" }}>Preview</h3>
          <div className="book-cover" style={{ minHeight: "220px" }}>
            <span className="pill">ebook</span>
            <div>{title || "Untitled Draft"}</div>
          </div>
          <p style={{ marginTop: "16px" }}>{description || "Add a synopsis to help readers."}</p>
          {status === "pending_review" && (
            <div className="panel" style={{ marginTop: "16px" }}>
              <strong>Pending review</strong>
              <p>Your book is in the admin queue for approval.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default BookEditor;
