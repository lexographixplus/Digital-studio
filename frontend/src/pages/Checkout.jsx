import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { demoBooks } from "../lib/demoData.js";
import { formatGmd } from "../lib/format.js";
import { getBookDetails } from "../lib/booksApi.js";
import { createCheckoutSession } from "../lib/paymentsApi.js";
import { useCurrentUser } from "../lib/useCurrentUser.js";

const apiUrl = import.meta.env.VITE_API_URL || "";

function Checkout() {
  const { id } = useParams();
  const { user } = useCurrentUser();
  const [book, setBook] = useState(demoBooks[0]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    if (!id) return undefined;

    getBookDetails(id)
      .then((data) => {
        if (active) setBook(data.book);
      })
      .catch(() => {
        if (active) setBook(demoBooks[0]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const handleCheckout = async () => {
    setProcessing(true);
    setError("");
    try {
      if (!apiUrl) throw new Error("Missing API URL");
      const result = await createCheckoutSession({
        apiUrl,
        bookId: book.id,
        amount: book.price,
        currency: book.currency,
        email: user?.email
      });
      if (result.checkoutUrl) {
        window.location.href = result.checkoutUrl;
      }
    } catch (err) {
      setError("Unable to start payment. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <section className="section">
      <h2 className="section-title">Checkout</h2>
      <p className="section-subtitle">Pay securely with Modem Pay.</p>
      {loading && <p>Loading order...</p>}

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
          {error && <p style={{ color: "#b23b2a" }}>{error}</p>}
          <button className="btn btn-primary" type="button" onClick={handleCheckout} disabled={processing}>
            {processing ? "Redirecting..." : "Proceed to payment"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default Checkout;
