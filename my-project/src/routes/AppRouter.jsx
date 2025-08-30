import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Home from "../Pages/Home.jsx"
import CartPage from "../Pages/CartPage.jsx"
import Navbar from "../components/Navbar.jsx"



const AppRouter = () => {
  return (
    <Router>
        <Navbar/>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cart" element={<CartPage />} />
    </Routes>
    </Router>
  )
}

export default AppRouter
