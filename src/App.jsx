import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [minPrice, setMinPrice] = useState(10); // default 10 USD

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=100")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
      })
      .catch((err) => console.error(err));
  }, []);

  // Filter products where price > 10 USD (or user input)
  const filteredProducts = products.filter(
    (prod) => prod.price > minPrice
  );

  return (
    <div className="table-container">

      {/* Filter Section */}
      <div className="filter-section">
        <label>Minimum Price (USD): </label>
        <input
          type="number"
          value={minPrice}
          onChange={(e) => setMinPrice(Number(e.target.value))}
        />
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Category</th>
            <th>Price ($)</th>
            <th>Rating</th>
            <th>Return Policy</th>
            <th>Shipping Info</th>
            <th>Thumbnail</th>
          </tr>
        </thead>

        <tbody>
          {filteredProducts.map((prod) => (
            <tr key={prod.id}>
              <td>{prod.id}</td>
              <td>{prod.title}</td>

              <td>
                <span className="category-badge">
                  {prod.category}
                </span>
              </td>

              <td>${prod.price}</td>

              <td className="rating">{prod.rating}</td>

              <td>{prod.returnPolicy || "No return policy"}</td>

              <td>{prod.shippingInformation || "Standard shipping"}</td>

              <td>
                <a
                  href={prod.thumbnail}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={prod.thumbnail}
                    alt={prod.title}
                    width="60"
                  />
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
