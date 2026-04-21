import { useEffect, useState } from "react";

function App() {
  const [search, setSearch] = useState("");

  // sample products
  const products = [
    { id: 1, name: "Laptop", price: 800 },
    { id: 2, name: "Phone", price: 500 },
    { id: 3, name: "Headphones", price: 100 },
    { id: 4, name: "Keyboard", price: 50 },
  ];

  useEffect(() => {
    if (window.Telegram) {
      const tg = window.Telegram.WebApp;
      tg.ready();

      const user = tg.initDataUnsafe?.user;
      console.log("User:", user);
    }
  }, []);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleBuy = (product) => {
    const tg = window.Telegram?.WebApp;

    if (tg) {
      tg.showAlert("Buying " + product.name);
    } else {
      alert("Buying " + product.name);
    }
  };

  return (
    <div style={{ padding: "15px", fontFamily: "Arial" }}>
      <h2>Mini Shop</h2>

      {/* Search */}
      <input
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "100%",
          marginBottom: "15px",
        }}
      />

      {/* Product List */}
      {filtered.map((product) => (
        <div
          key={product.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{product.name}</h3>
          <p>${product.price}</p>
          <button onClick={() => handleBuy(product)}>Buy</button>
        </div>
      ))}
    </div>
  );
}

export default App;