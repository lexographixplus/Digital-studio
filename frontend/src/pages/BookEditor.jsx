import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  createBookDraft,
  getBookDetails,
  submitForReview,
  updateBookDraft
} from "../lib/booksApi.js";
import { useCurrentUser } from "../lib/useCurrentUser.js";

function BookEditor({ mode }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useCurrentUser();
  const [bookId, setBookId] = useState(id || null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(120);
  const [status, setStatus] = useState("draft");
  const [format, setFormat] = useState("ebook");
  const [author, setAuthor] = useState("");
  const [coverFile, setCoverFile] = useState(null);
  const [coverPreview, setCoverPreview] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    if (mode === "edit" && id) {
      getBookDetails(id)
        .then((data) => {
          if (!active) return;
          setBookId(id);
          setTitle(data.book.title || "");
          setDescription(data.book.description || "");
          setPrice(Number(data.book.price) || 0);
          setStatus(data.book.status || "draft");
          setFormat(data.book.format || "ebook");
          setAuthor(data.book.author || "");
          setCoverPreview(data.book.coverUrl || null);
        })
        .catch(() => {
          if (active) setError("Unable to load book.");
        });
    }

    return () => {
      active = false;
    };
  }, [id, mode]);

  const handleCoverChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      setCoverFile(file);
      setCoverPreview(URL.createObjectURL(file));
    }
  };

  const handleSaveDraft = async () => {
    setSaving(true);
    setError("");
    try {
      if (bookId) {
        await updateBookDraft(bookId, { title, description, price, format, author }, coverFile);
      } else {
        const created = await createBookDraft({
          title,
          description,
          price,
          format,
          author,
          creatorId: user?.$id,
          coverFile
        });
        setBookId(created.id);
      }
      setStatus("draft");
    } catch (err) {
      setError("Unable to save draft.");
    } finally {
      setSaving(false);
    }
  };

  const handlePublish = async () => {
    setSaving(true);
    setError("");
    try {
      let activeBookId = bookId;
      if (!activeBookId) {
        const created = await createBookDraft({
          title,
          description,
          price,
          format,
          author,
          creatorId: user?.$id,
          coverFile
        });
        activeBookId = created.id;
        setBookId(activeBookId);
      }

      await submitForReview(activeBookId);
      setStatus("pending_review");
      setTimeout(() => {
        navigate("/studio");
      }, 900);
    } catch (err) {
      setError("Unable to submit for review.");
    } finally {
      setSaving(false);
    }
  };

  const coverStyle = coverPreview
    ? {
        backgroundImage: `url(${coverPreview})`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }
    : undefined;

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
              <label>Author name</label>
              <input className="input" value={author} onChange={(e) => setAuthor(e.target.value)} />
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
              <label>Format</label>
              <select className="input" value={format} onChange={(e) => setFormat(e.target.value)}>
                <option value="ebook">Ebook</option>
                <option value="audiobook">Audiobook</option>
              </select>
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
              <input className="input" type="file" accept="image/*" onChange={handleCoverChange} />
            </div>
            {error && <p style={{ color: "#b23b2a" }}>{error}</p>}
            <div className="nav-actions">
              <button className="btn btn-ghost" type="button" onClick={handleSaveDraft} disabled={saving}>
                {saving ? "Saving..." : "Save draft"}
              </button>
              <button className="btn btn-primary" type="button" onClick={handlePublish} disabled={saving}>
                {saving ? "Submitting..." : "Publish for review"}
              </button>
            </div>
          </div>
        </div>
        <div className="panel">
          <p className="pill">Status: {status}</p>
          <h3 style={{ margin: "16px 0" }}>Preview</h3>
          <div className="book-cover" style={{ minHeight: "220px", ...coverStyle }}>
            <span className="pill">{format}</span>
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
