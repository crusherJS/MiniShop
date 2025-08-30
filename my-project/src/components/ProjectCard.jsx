import React from "react";
import { useCart } from "../context/CartContext";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart(product);
    toast.success(`${product.title} added to cart!`);
  };

  return (
    <motion.div
      className="bg-white p-4 rounded-xl shadow-lg hover:shadow-2xl transition duration-300"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
    >
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-48 object-cover rounded-md mb-4"
      />
      <h2 className="text-lg font-semibold mb-1">{product.title}</h2>
      <p className="text-sm text-gray-500 mb-2">{product.brand}</p>
      <p className="text-green-600 font-bold text-md mb-3">${product.price}</p>
      <button
        onClick={handleAdd}
        className="bg-black text-white px-4 py-2 rounded-full hover:bg-gray-800 transition"
      >
        Add to Cart
      </button>
    </motion.div>
  );
};

export default ProductCard;
