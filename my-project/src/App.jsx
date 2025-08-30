import React from "react";
import AppRouter from "./routes/AppRouter";
import Navbar from "./components/Navbar";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { CartProvider } from "./context/CartContext";

const App = () => {
  return (
    <>
    <CartProvider>
      <AppRouter />
      <ToastContainer position="bottom-right" autoClose={1500} theme="light" />
    </CartProvider>
    </>
  );
};

export default App;
