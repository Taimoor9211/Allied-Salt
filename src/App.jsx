import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext"; // Add this import
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Products from "./pages/Products";
import SingleProduct from "./pages/SingleProduct"; // Add this import
import Cart from "./pages/Cart"; // We'll create this next
import OrderPage from "./pages/OrderPage";
import PaymentPage from "./components/PaymentPage";
import OrderSuccessPage from "./components/OrderSuccessPage";

const App = () => {
  return (
    <CartProvider>
      {" "}
      {/* Wrap everything with CartProvider */}
      <Router>
        <div className="min-h-screen bg-white flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/products" element={<Products />} />
              <Route path="/order" element={<OrderPage />} />
              <Route path="/payment" element={<PaymentPage />} />
              <Route path="/order-success" element={<OrderSuccessPage />} />
              <Route path="/product/:id" element={<SingleProduct />} />{" "}
              {/* Add this route */}
              <Route path="/cart" element={<Cart />} /> {/* Add cart route */}
              {/* 404 Fallback Route */}
              <Route
                path="*"
                element={
                  <div className="flex items-center justify-center min-h-screen">
                    <div className="text-center">
                      <h1 className="text-4xl font-bold text-gray-800 mb-4">
                        404 - Page Not Found
                      </h1>
                      <p className="text-gray-600">
                        The page you're looking for doesn't exist.
                      </p>
                    </div>
                  </div>
                }
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
};

export default App;
