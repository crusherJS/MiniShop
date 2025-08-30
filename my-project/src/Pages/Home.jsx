import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProjectCard";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch products from API
  useEffect(() => {
    axios.get("https://dummyjson.com/products")
      .then((res) => {
        setProducts(res.data.products);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="bg-[#f7f7f7] min-h-screen px-6 py-10">
      <h1 className="text-3xl font-bold text-center mb-8">🛍️ MiniShop — Premium Picks</h1>
      {loading ? (
        <div className="text-center text-lg">Loading products...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
