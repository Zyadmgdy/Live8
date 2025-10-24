// App.js (updated)
import { createBrowserRouter, createRoutesFromElements, Outlet, Route, RouterProvider } from 'react-router-dom'
import NavBar from './pages/NavBar'
import Footer from './pages/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Cart from './pages/Cart'
import Payment from './pages/Payment'
import Wishlist from './pages/wishlist'
import Register from './pages/Register'
import Sign from './pages/Sign'
import Portfolio from './pages/Portfolio'
import OrderSuccess from './pages/OrderSuccess'
import OrderHistory from './pages/OrderHistory'

const Layout = () => {
  return (
    <>
    <NavBar />
    <Outlet />
    <Footer />
    </>
  )
}

const App = () => {

  const router = createBrowserRouter(createRoutesFromElements(
    <Route>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/orders" element={<OrderHistory />} />
      </Route>

      <Route path="/sign" element={<Sign />}></Route>
      <Route path="/register" element={<Register />}></Route>

      <Route path="/payment" element={<Payment />}></Route>
      
    </Route>
  ))
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App