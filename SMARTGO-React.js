import React, { useState } from "react";

export default function SmartGo() {
  const [query, setQuery] = useState("");
  const [isCartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [user, setUser] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);
  const [phone, setPhone] = useState("");

  // --- PRODUCT DATA ---
  const products = [
    // Fruits & Veg
    { id: 1, title: "Bananas (1 kg)", price: 60, category: "Fruits & Veg" },
    { id: 2, title: "Tomatoes (1 kg)", price: 40, category: "Fruits & Veg" },
    { id: 3, title: "Potatoes (1 kg)", price: 30, category: "Fruits & Veg" },
    { id: 4, title: "Apples (1 kg)", price: 150, category: "Fruits & Veg" },
    { id: 5, title: "Carrots (1 kg)", price: 45, category: "Fruits & Veg" },
    { id: 6, title: "Cucumber (1 kg)", price: 40, category: "Fruits & Veg" },
    { id: 7, title: "Mango (1 kg)", price: 120, category: "Fruits & Veg" },
    { id: 8, title: "Onions (1 kg)", price: 35, category: "Fruits & Veg" },
    { id: 9, title: "Watermelon (1 pc)", price: 90, category: "Fruits & Veg" },
    { id: 10, title: "Pineapple (1 pc)", price: 70, category: "Fruits & Veg" },

    // Dairy & Eggs
    { id: 11, title: "Milk (1 L)", price: 46, category: "Dairy & Eggs" },
    { id: 12, title: "Eggs (6 pcs)", price: 60, category: "Dairy & Eggs" },
    { id: 13, title: "Paneer (200g)", price: 95, category: "Dairy & Eggs" },
    { id: 14, title: "Butter (500g)", price: 280, category: "Dairy & Eggs" },
    { id: 15, title: "Cheese (200g)", price: 120, category: "Dairy & Eggs" },
    { id: 16, title: "Curd (500g)", price: 50, category: "Dairy & Eggs" },
    { id: 17, title: "Cream (250ml)", price: 75, category: "Dairy & Eggs" },
    { id: 18, title: "Flavored Milk", price: 45, category: "Dairy & Eggs" },
    { id: 19, title: "Yogurt Cup", price: 40, category: "Dairy & Eggs" },

    // Personal Care
    { id: 45, title: "Shampoo (200ml)", price: 120, category: "Personal Care" },
    { id: 46, title: "Soap (Pack of 3)", price: 90, category: "Personal Care" },
    { id: 47, title: "Toothpaste (150g)", price: 80, category: "Personal Care" },
    { id: 48, title: "Toothbrush Set", price: 60, category: "Personal Care" },
    { id: 49, title: "Body Lotion (250ml)", price: 150, category: "Personal Care" },
    { id: 50, title: "Face Wash (100ml)", price: 130, category: "Personal Care" },
    { id: 51, title: "Hair Oil (200ml)", price: 110, category: "Personal Care" },
    { id: 52, title: "Deodorant", price: 180, category: "Personal Care" },
    { id: 53, title: "Razor", price: 95, category: "Personal Care" },
    { id: 54, title: "Hand Sanitizer", price: 75, category: "Personal Care" },

    // Household & Grocery
    { id: 55, title: "Dish Soap", price: 80, category: "Household & Grocery" },
    { id: 56, title: "Floor Cleaner", price: 150, category: "Household & Grocery" },
    { id: 57, title: "Detergent Powder", price: 200, category: "Household & Grocery" },
    { id: 58, title: "Cooking Oil (1 L)", price: 180, category: "Household & Grocery" },
    { id: 59, title: "Rice (5 kg)", price: 400, category: "Household & Grocery" },
    { id: 60, title: "Wheat Flour (5 kg)", price: 250, category: "Household & Grocery" },
    { id: 61, title: "Sugar (1 kg)", price: 45, category: "Household & Grocery" },
    { id: 62, title: "Salt (1 kg)", price: 20, category: "Household & Grocery" },
    { id: 63, title: "Tea (250g)", price: 150, category: "Household & Grocery" },
    { id: 64, title: "Coffee (100g)", price: 120, category: "Household & Grocery" },
  ];

  const categories = [
    { name: "All", color: "#e2e8f0" },
    { name: "Fruits & Veg", color: "#caffbf" },
    { name: "Dairy & Eggs", color: "#bdb2ff" },
    { name: "Personal Care", color: "#ffadad" },
    { name: "Household & Grocery", color: "#ffd6a5" },
  ];

  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchesQuery = p.title.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  // --- CART HANDLERS ---
  const handleAddToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(cart.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item)));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const handleRemoveFromCart = (id) => setCart(cart.filter((item) => item.id !== id));
  const increaseQty = (id) => setCart(cart.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item)));
  const decreaseQty = (id) =>
    setCart(cart.map((item) => (item.id === id && item.qty > 1 ? { ...item, qty: item.qty - 1 } : item)));
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  // --- LOGIN HANDLERS ---
  const handleGoogleLogin = () => {
    const name = prompt("Simulate Google login: Enter your name");
    if (name) {
      setUser({ name });
      setModalOpen(false);
    }
  };

  const handlePhoneLogin = () => {
    if (!phone) return alert("Enter phone number");
    setUser({ name: `User +${phone}` });
    setModalOpen(false);
  };

  const handleLogout = () => {
    setUser(null);
    setCart([]);
  };

  return (
    <div style={{ fontFamily: "Inter, sans-serif", background: "#f9fafb", color: "#111" }}>
      {/* HEADER */}
      <header style={{ background: "#fff", padding: "18px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 2px 6px rgba(0,0,0,0.05)" }}>
        <h2 style={{ color: "#ff3b3b" }}>SmartGo Grocery</h2>
        <input
          placeholder="Search groceries..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ padding: "10px 14px", borderRadius: "10px", border: "1px solid #e5e7eb", width: "40%" }}
        />
        {!user ? (
          <button onClick={() => setModalOpen(true)} style={{ background: "#ff3b3b", color: "#fff", padding: "10px 14px", borderRadius: "10px", border: "none" }}>
            Login / Signup
          </button>
        ) : (
          <>
            <span style={{ fontWeight: 600 }}>Hello, {user.name}</span>
            <button onClick={handleLogout} style={{ marginLeft: "10px", padding: "6px 12px", borderRadius: "6px", border: "1px solid #e5e7eb" }}>
              Logout
            </button>
          </>
        )}
        <button onClick={() => setCartOpen(true)} style={{ background: "#fff", border: "1px solid #e5e7eb", padding: "10px 14px", borderRadius: "10px", marginLeft: "10px" }}>
          🛒 Cart ({cart.length})
        </button>
      </header>

      {/* CATEGORY BAR */}
      <div style={{ display: "flex", gap: "12px", overflowX: "auto", padding: "18px" }}>
        {categories.map((cat) => (
          <div
            key={cat.name}
            onClick={() => setSelectedCategory(cat.name)}
            style={{
              background: selectedCategory === cat.name ? cat.color : "#fff",
              padding: "10px 14px",
              borderRadius: "12px",
              cursor: "pointer",
              boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
              fontWeight: 500,
            }}
          >
            {cat.name}
          </div>
        ))}
      </div>

      {/* PRODUCTS */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: "16px", padding: "0 18px 40px" }}>
        {filteredProducts.map((p) => (
          <div key={p.id} style={{ background: "#fff", borderRadius: "12px", padding: "12px", boxShadow: "0 2px 6px rgba(0,0,0,0.05)", textAlign: "center" }}>
            <div style={{ fontWeight: 600, marginBottom: "6px" }}>{p.title}</div>
            <div style={{ color: "#ff3b3b", fontWeight: 700 }}>₹{p.price}</div>
            <button onClick={() => handleAddToCart(p)} style={{ background: "#ff3b3b", color: "#fff", border: "none", borderRadius: "8px", padding: "8px 10px", marginTop: "8px", cursor: "pointer" }}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* CART DRAWER */}
      {isCartOpen && (
        <div style={{ position: "fixed", top: 0, right: 0, width: "350px", height: "100vh", background: "#fff", boxShadow: "-2px 0 10px rgba(0,0,0,0.1)", padding: "20px", overflowY: "auto" }}>
          <h3>🛒 Your Cart</h3>
          <hr />
          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <>
              {cart.map((item) => (
                <div key={item.id} style={{ margin: "12px 0", borderBottom: "1px solid #eee", paddingBottom: "8px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>{item.title}</span>
                    <span>₹{item.price * item.qty}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: "6px" }}>
                    <div>
                      <button onClick={() => decreaseQty(item.id)} style={{ padding: "4px 8px" }}>➖</button>
                      <span style={{ margin: "0 8px" }}>{item.qty}</span>
                      <button onClick={() => increaseQty(item.id)} style={{ padding: "4px 8px" }}>➕</button>
                    </div>
                    <button onClick={() => handleRemoveFromCart(item.id)} style={{ color: "red", border: "none", background: "transparent", cursor: "pointer" }}>
                      ❌ Remove
                    </button>
                  </div>
                </div>
              ))}
              <hr />
              <div style={{ fontWeight: "bold", margin: "10px 0" }}>Total: ₹{totalPrice}</div>
              <button style={{ background: "#22c55e", color: "#fff", border: "none", borderRadius: "8px", padding: "10px 14px", cursor: "pointer", marginTop: "10px" }}>
                Proceed to Pay
              </button>
            </>
          )}
          <button onClick={() => setCartOpen(false)} style={{ background: "transparent", border: "none", marginTop: "20px", cursor: "pointer", color: "#555" }}>
            Close
          </button>
        </div>
      )}

      {/* LOGIN / SIGNUP MODAL */}
      {isModalOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "#fff", padding: "20px", borderRadius: "12px", width: "360px", textAlign: "center" }}>
            <h3>Login / Signup</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "12px" }}>
              <button onClick={handleGoogleLogin} style={{ background: "#4285F4", color: "#fff", border: "none", borderRadius: "10px", padding: "10px", cursor: "pointer" }}>
                Login with Google
              </button>
              <input
                type="tel"
                placeholder="Enter phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={{ padding: "10px", borderRadius: "8px", border: "1px solid #e5e7eb" }}
              />
              <button onClick={handlePhoneLogin} style={{ background: "#ff3b3b", color: "#fff", border: "none", borderRadius: "10px", padding: "10px", cursor: "pointer" }}>
                Send OTP
              </button>
            </div>
            <button onClick={() => setModalOpen(false)} style={{ marginTop: "12px", background: "transparent", border: "none", cursor: "pointer" }}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
