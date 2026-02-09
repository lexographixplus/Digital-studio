import { reviewQueue } from "../lib/demoData.js";

function AdminReview() {
  return (
    <section className="section">
      <h2 className="section-title">Review Queue</h2>
      <p className="section-subtitle">Approve or reject pending submissions.</p>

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
            {reviewQueue.map((item) => (
              <tr key={item.id}>
                <td>{item.title}</td>
                <td>{item.creator}</td>
                <td>{item.submitted}</td>
                <td>
                  <div className="nav-actions">
                    <button className="btn btn-primary" type="button">Approve</button>
                    <button className="btn btn-ghost" type="button">Reject</button>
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
