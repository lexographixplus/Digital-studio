import { useEffect, useState } from "react";
import { reviewQueue } from "../lib/demoData.js";
import { listPendingReviewBooks } from "../lib/booksApi.js";
import { approveBook, rejectBook } from "../lib/adminApi.js";

const apiUrl = import.meta.env.VITE_API_URL || "";
const adminSecret = import.meta.env.VITE_ADMIN_SECRET || "";

function AdminReview() {
  const [queue, setQueue] = useState(reviewQueue);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    listPendingReviewBooks()
      .then((items) => {
        if (active && items.length) setQueue(items);
      })
      .catch(() => {
        if (active) setQueue(reviewQueue);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleApprove = async (bookId) => {
    setError("");
    try {
      if (!apiUrl || !adminSecret) {
        throw new Error("Missing admin configuration");
      }
      await approveBook({ apiUrl, adminSecret, bookId });
      setQueue((prev) => prev.filter((item) => item.id !== bookId));
    } catch (err) {
      setError("Unable to approve. Check admin configuration.");
    }
  };

  const handleReject = async (bookId) => {
    setError("");
    try {
      if (!apiUrl || !adminSecret) {
        throw new Error("Missing admin configuration");
      }
      await rejectBook({ apiUrl, adminSecret, bookId, reason: "Needs changes" });
      setQueue((prev) => prev.filter((item) => item.id !== bookId));
    } catch (err) {
      setError("Unable to reject. Check admin configuration.");
    }
  };

  return (
    <section className="section">
      <h2 className="section-title">Review Queue</h2>
      <p className="section-subtitle">Approve or reject pending submissions.</p>
      {loading && <p>Loading review queue...</p>}
      {error && <p style={{ color: "#b23b2a" }}>{error}</p>}

      <div className="panel">
        <table className="table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Creator</th>
              <th>Submitted</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {queue.map((item) => (
              <tr key={item.id}>
                <td>{item.title}</td>
                <td>{item.creator}</td>
                <td>{item.submitted}</td>
                <td>
                  <div className="nav-actions">
                    <button className="btn btn-primary" type="button" onClick={() => handleApprove(item.id)}>
                      Approve
                    </button>
                    <button className="btn btn-ghost" type="button" onClick={() => handleReject(item.id)}>
                      Reject
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default AdminReview;
