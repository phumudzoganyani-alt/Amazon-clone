import Header from "./components/Header";
import React from "react";
import Hero from "./components/Hero";
import Main from "./components/Main"; // Ensure uppercase 'Main'
import products from "./data/products";
import Footer from "./components/Footer";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Cart from "./components/Cart";
import { useStateValue } from "./StateProvider";

function App() {
  const [{ searchTerm }] = useStateValue();

  
  const filteredProducts = products.map((category) => ({
    ...category,
    items: category.items.filter((item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()),
    ),
  }));

  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/checkout" element={<Cart />} />
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Main products={filteredProducts} />
            </>
          }
        />
      </Routes>
      <Footer />
    </Router>
  );
}
export default App;
