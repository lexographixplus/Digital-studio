import { useParams } from "react-router-dom";
import { demoBooks } from "../lib/demoData.js";
import { formatGmd } from "../lib/format.js";

function Checkout() {
  const { id } = useParams();
  const book = demoBooks.find((item) => item.id === id) || demoBooks[0];

  return (
    <section className="section">
      <h2 className="section-title">Checkout</h2>
      <p className="section-subtitle">Pay securely with Modem Pay.</p>

      <div className="grid grid-2">
        <div className="panel">
          <h3>Order summary</h3>
          <div className="card-row" style={{ marginTop: "16px" }}>
            <span>{book.title}</span>
            <strong>{formatGmd(book.price)}</strong>
          </div>
          <div className="card-row" style={{ marginTop: "8px" }}>
            <span>Format</span>
            <span>{book.format}</span>
          </div>
          <div className="card-row" style={{ marginTop: "8px" }}>
            <span>Total</span>
            <strong>{formatGmd(book.price)}</strong>
          </div>
        </div>
        <div className="panel">
          <h3>Pay with Modem Pay</h3>
          <p style={{ margin: "12px 0" }}>
            You will be redirected to complete payment and then returned to your library.
          </p>
          <button className="btn btn-primary" type="button">Proceed to payment</button>
        </div>
      </div>
    </section>
  );
}

export default Checkout;
