import { Link } from "react-router-dom";

function Landing() {
  return (
    <section>
      <div className="hero">
        <div className="hero-content">
          <p className="pill">Digital studio for Gambian creators</p>
          <h1>Craft ebooks and audiobooks. Publish with confidence.</h1>
          <p>
            LexoGraphix Studio gives authors a focused workspace to write, price, and
            sell their stories. Publish for review, track sales, and keep your library
            organized.
          </p>
          <div className="nav-actions">
            <Link to="/studio" className="btn btn-primary">Start a new book</Link>
            <Link to="/market" className="btn btn-ghost">Explore marketplace</Link>
          </div>
        </div>
        <div className="hero-panel">
          <h3>Publishing checklist</h3>
          <div className="form-grid" style={{ marginTop: "16px" }}>
            <div className="card-row">
              <span>Drafts in progress</span>
              <strong>4</strong>
            </div>
            <div className="card-row">
              <span>Pending review</span>
              <strong>2</strong>
            </div>
            <div className="card-row">
              <span>Approved listings</span>
              <strong>12</strong>
            </div>
            <button className="btn btn-primary">Go to dashboard</button>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">Everything you need to publish</h2>
        <p className="section-subtitle">
          Write inside the app, add chapters, set pricing in GMD, and submit for admin review.
        </p>
        <div className="grid grid-3">
          <div className="panel">
            <h3>Structured editor</h3>
            <p>Compose chapters in a clean workspace with autosave and versioning.</p>
          </div>
          <div className="panel">
            <h3>Pricing controls</h3>
            <p>Set regional pricing, preview revenue, and adjust per format.</p>
          </div>
          <div className="panel">
            <h3>Admin review</h3>
            <p>Publish with confidence. Each book is reviewed before it goes live.</p>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">How it works</h2>
        <div className="grid grid-3">
          <div className="panel">
            <h3>1. Create</h3>
            <p>Build chapters, upload covers, and craft your metadata.</p>
          </div>
          <div className="panel">
            <h3>2. Submit</h3>
            <p>Hit publish to send your book to the review queue.</p>
          </div>
          <div className="panel">
            <h3>3. Sell</h3>
            <p>Once approved, your listing appears in the marketplace.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Landing;
