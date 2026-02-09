import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Landing from "./pages/Landing.jsx";
import Marketplace from "./pages/Marketplace.jsx";
import BookDetails from "./pages/BookDetails.jsx";
import Library from "./pages/Library.jsx";
import Studio from "./pages/Studio.jsx";
import BookEditor from "./pages/BookEditor.jsx";
import AdminReview from "./pages/AdminReview.jsx";
import Checkout from "./pages/Checkout.jsx";
import Auth from "./pages/Auth.jsx";
import NotFound from "./pages/NotFound.jsx";

function App() {
  return (
    <div className="app-shell">
      <div className="bg-orb bg-orb--one" />
      <div className="bg-orb bg-orb--two" />
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/market" element={<Marketplace />} />
          <Route path="/book/:id" element={<BookDetails />} />
          <Route path="/library" element={<Library />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/studio/new" element={<BookEditor mode="create" />} />
          <Route path="/studio/edit/:id" element={<BookEditor mode="edit" />} />
          <Route path="/admin/review" element={<AdminReview />} />
          <Route path="/checkout/:id" element={<Checkout />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
