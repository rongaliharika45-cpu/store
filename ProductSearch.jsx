import { useState } from "react";

export default function ProductSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch(`/api/products?name=${encodeURIComponent(query)}`);
    const data = await res.json();
    setResults(data);
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 400, margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h2>Product Search</h2>
      <form onSubmit={handleSearch} style={{ marginBottom: 16 }}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name or SKU"
          style={{ width: "70%", padding: 8 }}
        />
        <button type="submit" style={{ padding: 8, marginLeft: 8 }}>Search</button>
      </form>
      {loading && <div>Loading...</div>}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {results.map((p) => (
          <li key={p.id} style={{ display: "flex", alignItems: "center", marginBottom: 16, border: "1px solid #eee", borderRadius: 8, padding: 8 }}>
            <img src={p.image} alt={p.name} width={60} height={60} style={{ marginRight: 16, borderRadius: 4 }} />
            <div>
              <div style={{ fontWeight: "bold" }}>{p.name}</div>
              <div>Price: ${(p.price / 100).toFixed(2)}</div>
              <div>Variant: {p.variant}</div>
              <div style={{ color: "#888", fontSize: 12 }}>SKU: {p.sku}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
