import { Heart, Menu, Search, ShoppingCart, User, X, LogOut } from 'lucide-react'
import React, { useState, useEffect } from 'react'
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../firebaseConfig';

const NavBar = () => {
  const products = useSelector((state) => state.appReducer.products);
  const wishlistItems = useSelector((state) => state.wishlistReducer?.items || []);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Listen for authentication state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
    });

    return () => unsubscribe();
  }, []);

  // Handle user logout
  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      navigate('/');
      setIsMenuOpen(false);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  // Get user initials for avatar
  const getUserInitials = (user) => {
    if (user?.displayName) {
      return user.displayName.charAt(0).toUpperCase();
    }
    if (user?.email) {
      return user.email.charAt(0).toUpperCase();
    }
    return 'U';
  };

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center h-20 px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">SS</span>
          </div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            ShopStyle
          </h2>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden mdl:flex gap-8 items-center">
          <li>
            <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">
              About
            </Link>
          </li>
          <li>
            <Link to="/contact" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">
              Contact
            </Link>
          </li>
          <li className="relative w-64">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search products..." 
                className="w-full px-4 py-2 pl-10 pr-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            </div>
          </li>
        </ul>

        {/* Desktop Icons */}
        <div className="hidden mdl:flex gap-6 items-center">
          {/* Wishlist Icon */}
          <Link 
            to="/wishlist" 
            className="relative p-2 text-gray-600 hover:text-red-500 transition-colors duration-200 group"
          >
            <Heart className="h-6 w-6 group-hover:scale-110 transition-transform" />
            {wishlistItems.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                {wishlistItems.length}
              </span>
            )}
            <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-sm px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
              Wishlist
            </div>
          </Link>

          {/* User Icon with Dropdown - Dynamic based on auth state */}
          <div className="relative group">
            <button className="p-2 text-gray-600 hover:text-blue-600 transition-colors duration-200 flex items-center gap-2">
              <User className="h-6 w-6 group-hover:scale-110 transition-transform" />
              {user && (
                <span className="text-sm font-medium text-gray-700">
                  Welcome, {user.displayName || user.email?.split('@')[0]}
                </span>
              )}
            </button>
            <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className="py-2">
                {user ? (
                  <>
                    <div className="px-4 py-3 text-sm text-gray-500 border-b border-gray-100">
                      <div className="font-medium text-gray-700">Signed in as</div>
                      <div className="text-blue-600">{user.email}</div>
                    </div>
                    <Link 
                      to="/portfolio" 
                      className="block px-4 py-3 text-gray-700 hover:bg-gray-100 transition-colors duration-200 border-b border-gray-100 flex items-center gap-3"
                    >
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {getUserInitials(user)}
                      </div>
                      <div>
                        <div className="font-medium">Portfolio</div>
                        <div className="text-xs text-gray-500">View your profile</div>
                      </div>
                    </Link>
                    <Link 
                      to="/wishlist" 
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors duration-200 border-b border-gray-100"
                    >
                      My Wishlist
                    </Link>
                    <Link 
                      to="/orders" 
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors duration-200 border-b border-gray-100"
                    >
                      Order History
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors duration-200 flex items-center gap-2"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link 
                      to="/sign" 
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                    >
                      Sign In
                    </Link>
                    <Link 
                      to="/register" 
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                    >
                      Register
                    </Link>
                  </>
                )}
              </div>
            </div>
            <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-sm px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
              {user ? 'Account' : 'Sign In'}
            </div>
          </div>

          {/* Cart Icon */}
          <Link 
            to="/cart" 
            className="relative p-2 text-gray-600 hover:text-green-600 transition-colors duration-200 group"
          >
            <ShoppingCart className="h-6 w-6 group-hover:scale-110 transition-transform" />
            {products.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                {products.length}
              </span>
            )}
            <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-sm px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
              Cart
            </div>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="mdl:hidden p-2 text-gray-600 hover:text-blue-600 transition-colors duration-200"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-20 left-0 w-full bg-white shadow-xl border-t border-gray-200 mdl:hidden">
            <div className="container mx-auto px-4 py-6">
              {/* User Welcome Section - Mobile */}
              {user && (
                <div className="mb-4 p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                      {getUserInitials(user)}
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Welcome back,</p>
                      <p className="font-medium text-gray-900">{user.displayName || user.email}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Mobile Navigation Links */}
              <ul className="flex flex-col gap-4 mb-6">
                <li>
                  <Link 
                    to="/" 
                    className="block py-3 px-4 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-xl font-medium transition-colors duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/about" 
                    className="block py-3 px-4 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-xl font-medium transition-colors duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/contact" 
                    className="block py-3 px-4 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-xl font-medium transition-colors duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Contact
                  </Link>
                </li>
                {user && (
                  <li>
                    <Link 
                      to="/portfolio" 
                      className="block py-3 px-4 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-xl font-medium transition-colors duration-200"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Portfolio
                    </Link>
                  </li>
                )}
                <li>
                  <Link 
                    to="/wishlist" 
                    className="block py-3 px-4 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-xl font-medium transition-colors duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Wishlist {wishlistItems.length > 0 && `(${wishlistItems.length})`}
                  </Link>
                </li>
                
                {/* Mobile Authentication Links - Dynamic based on auth state */}
                {user ? (
                  <>
                    <li>
                      <Link 
                        to="/orders" 
                        className="block py-3 px-4 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-xl font-medium transition-colors duration-200"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Order History
                      </Link>
                    </li>
                    <li>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left py-3 px-4 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-xl font-medium transition-colors duration-200 flex items-center gap-2"
                      >
                        <LogOut className="h-5 w-5" />
                        Sign Out
                      </button>
                    </li>
                  </>
                ) : (
                  <>
                    <li>
                      <Link 
                        to="/sign" 
                        className="block py-3 px-4 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-xl font-medium transition-colors duration-200"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Sign In
                      </Link>
                    </li>
                    <li>
                      <Link 
                        to="/register" 
                        className="block py-3 px-4 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-xl font-medium transition-colors duration-200"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Register
                      </Link>
                    </li>
                  </>
                )}
              </ul>

              {/* Mobile Search */}
              <div className="mb-6">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Search products..." 
                    className="w-full px-4 py-3 pl-10 pr-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <Search className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                </div>
              </div>

              {/* Mobile Action Icons */}
              <div className="flex justify-around items-center border-t border-gray-200 pt-6">
                <Link 
                  to="/wishlist" 
                  className="flex flex-col items-center gap-1 text-gray-600 hover:text-red-500 transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="relative">
                    <Heart className="h-6 w-6" />
                    {wishlistItems.length > 0 && (
                      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                        {wishlistItems.length}
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-medium">Wishlist</span>
                </Link>

                {user ? (
                  <Link 
                    to="/portfolio" 
                    className="flex flex-col items-center gap-1 text-gray-600 hover:text-blue-600 transition-colors duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-medium text-sm">
                      {getUserInitials(user)}
                    </div>
                    <span className="text-xs font-medium">Profile</span>
                  </Link>
                ) : (
                  <Link 
                    to="/sign" 
                    className="flex flex-col items-center gap-1 text-gray-600 hover:text-blue-600 transition-colors duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <User className="h-6 w-6" />
                    <span className="text-xs font-medium">Account</span>
                  </Link>
                )}

                <Link 
                  to="/cart" 
                  className="flex flex-col items-center gap-1 text-gray-600 hover:text-green-600 transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="relative">
                    <ShoppingCart className="h-6 w-6" />
                    {products.length > 0 && (
                      <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                        {products.length}
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-medium">Cart</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default NavBar;