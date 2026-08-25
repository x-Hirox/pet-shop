import React, { useEffect, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { useAppDispatch, useAppSelector } from "./app/hooks";
import { fetchAnimalsData } from "./features/animals/animalsSlice";
import { fetchCategories } from "./features/categories/categoriesSlice";
import { addToCart } from "./features/cart/cartSlice";
import { toggleWishlist } from "./features/wishlist/wishlistSlice";

import AdminPanel from "./features/admin/AdminPanel";
import { CartPage } from "./features/cart/CartPage";
import { WishlistPage } from "./features/wishlist/WishlistPage";
import type { Animal, Currency } from "./types";

const HomePage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { animals } = useAppSelector((state) => state.animals);
  const wishlist = useAppSelector((state) => state.wishlist.items);

  const [currency, setCurrency] = useState<Currency>("GEL");
  const [search, setSearch] = useState("");

  const popularAnimals = animals.filter((a: Animal) => a.isPopular);

  const filteredAnimals = animals.filter((a: Animal) => {
    return a.name.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "20px",
          gap: "10px",
        }}
      >
        <input
          type="text"
          placeholder="ძებნა სახელით..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            width: "300px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />
        <button
          onClick={() => setCurrency(currency === "GEL" ? "USD" : "GEL")}
          style={{
            padding: "10px 20px",
            background: "#f39c12",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          ვალუტა: {currency}
        </button>
      </div>

      {popularAnimals.length > 0 && (
        <div style={{ marginBottom: "40px" }}>
          <h2>🔥 პოპულარული ბინადარნი</h2>
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={20}
            slidesPerView={3}
            navigation
            pagination={{ clickable: true }}
            style={{ paddingBottom: "30px" }}
          >
            {popularAnimals.map((animal: Animal) => (
              <SwiperSlide key={animal.id}>
                <div
                  style={{
                    background: "#eef2f5",
                    padding: "20px",
                    borderRadius: "10px",
                    textAlign: "center",
                  }}
                >
                  <h3>{animal.name}</h3>
                  <p style={{ fontWeight: "bold", color: "#2c3e50" }}>
                    {currency === "GEL"
                      ? `₾${animal.priceGEL}`
                      : `$${animal.priceUSD}`}
                  </p>
                  <button
                    onClick={() => dispatch(addToCart(animal))}
                    style={{
                      background: "#2ecc71",
                      color: "white",
                      border: "none",
                      padding: "8px 15px",
                      borderRadius: "5px",
                      cursor: "pointer",
                    }}
                  >
                    კალათაში დამატება
                  </button>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}

      <h2>🐾 ყველა ცხოველი</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {filteredAnimals.map((animal: Animal) => {
          const isWish = wishlist.some((w: Animal) => w.id === animal.id);
          return (
            <div
              key={animal.id}
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                borderRadius: "8px",
                background: "white",
                position: "relative",
              }}
            >
              <button
                onClick={() => dispatch(toggleWishlist(animal))}
                style={{
                  position: "absolute",
                  top: "10px",
                  right: "10px",
                  background: "none",
                  border: "none",
                  fontSize: "20px",
                  cursor: "pointer",
                }}
              >
                {isWish ? "❤️" : "🤍"}
              </button>
              <h3>{animal.name}</h3>
              <p>{animal.description}</p>
              <p>
                <strong>მარაგი:</strong> {animal.stock}
              </p>
              <p
                style={{
                  fontSize: "18px",
                  fontWeight: "bold",
                  color: "#27ae60",
                }}
              >
                {currency === "GEL"
                  ? `₾${animal.priceGEL}`
                  : `$${animal.priceUSD}`}
              </p>
              <button
                onClick={() => dispatch(addToCart(animal))}
                disabled={animal.stock <= 0}
                style={{
                  width: "100%",
                  padding: "10px",
                  background: animal.stock > 0 ? "#3498db" : "#95a5a6",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: animal.stock > 0 ? "pointer" : "not-allowed",
                }}
              >
                {animal.stock > 0 ? "კალათაში დამატება" : "ამოწურულია"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default function App() {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);
  const wishlistItems = useAppSelector((state) => state.wishlist.items);

  useEffect(() => {
    dispatch(fetchAnimalsData());
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <div>
      <nav
        style={{
          background: "#2c3e50",
          padding: "15px 30px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "22px",
            fontWeight: "bold",
          }}
        >
          🐶 PET SHOP
        </Link>
        <div style={{ display: "flex", gap: "20px" }}>
          <Link to="/" style={{ color: "white", textDecoration: "none" }}>
            მთავარი
          </Link>
          <Link
            to="/wishlist"
            style={{ color: "white", textDecoration: "none" }}
          >
            ❤️ Wishlist ({wishlistItems.length})
          </Link>
          <Link to="/cart" style={{ color: "white", textDecoration: "none" }}>
            🛒 Cart ({cartItems.reduce((acc, i) => acc + i.quantity, 0)})
          </Link>
          <Link
            to="/admin"
            style={{
              color: "#f1c40f",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            ⚙️ Admin Panel
          </Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    </div>
  );
}
