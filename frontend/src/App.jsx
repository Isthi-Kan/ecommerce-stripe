import { useEffect } from "react"
import { Route, Routes, useLocation } from "react-router-dom"
import Home from "./pages/Home.jsx"
import Collection from "./pages/Collection.jsx"
import Cart from "./pages/Cart.jsx"
import Login from "./pages/Login.jsx"
import Orders from "./pages/Orders.jsx"
import About from "./pages/About.jsx"
import Contact from "./pages/Contact.jsx"
import PrivacyPolicy from "./pages/PrivacyPolicy.jsx"
import Product from "./pages/Product.jsx"
import PlaceOrder from "./pages/PlaceOrder.jsx"
import Navbar from "./components/Navbar.jsx"
import Footer from "./components/Footer.jsx"
import SearchBar from "./components/SearchBar.jsx"
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Verify from "./pages/Verify.jsx"

const App = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
	<div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 pt-7">
      <ToastContainer />
      <Navbar />
      <SearchBar />

      <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/collection' element={<Collection />} />
      <Route path='/about' element={<About />} />
      <Route path='/contact' element={<Contact />} />
      <Route path='/privacy-policy' element={<PrivacyPolicy />} />
      <Route path='/product/:productId' element={<Product key={location.pathname} />} />
      <Route path='/cart' element={<Cart />} />
      <Route path='/login' element={<Login />} />
      <Route path='/place-order' element={<PlaceOrder />} />
      <Route path='/orders' element={<Orders />} />
      <Route path='/verify' element={<Verify />} />
      </Routes>
      <Footer />

    </div>
  )
}

export default App
