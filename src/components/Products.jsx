import React, { useEffect, useState } from "react";
import axios from "axios";
import { addToCart } from "../Redux/appSlice";
import { useDispatch, useSelector } from "react-redux";
import { MoonLoader } from "react-spinners";
import { addToWishlist, removeFromWishlist } from "../Redux/wishlistSlice";

const Products = () => {
  const dispatch = useDispatch();
  const cartProducts = useSelector((state) => state.appReducer.products);
  const wishlistProducts = useSelector((state) => state.wishlistReducer.products || []);
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((response) => {
        setTimeout(() => {
          setProducts(response.data);
          setLoading(false);
        }, 1200);
      })
      .catch(() => {
        setTimeout(() => {
          setError("Failed to fetch products. Please try again later.");
          setLoading(false);
        }, 1200);
      });
  }, []);

  const handleAddToCart = (product) => {
    const isInCart = cartProducts.some(item => item.id === product.id);
    
    if (!isInCart) {
      dispatch(
        addToCart({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          quantity: 1,
        })
      );
      alert('Added to cart');
    } else {
      alert('This item is already in your cart');
    }
  };

  const handleWishlistToggle = (product) => {
    const isInWishlist = wishlistProducts.some(item => item.id === product.id);
    
    if (isInWishlist) {
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(
        addToWishlist({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          rating: product.rating,
        })
      );
    }
  };

  const isInWishlist = (productId) => wishlistProducts.some(item => item.id === productId);
  const isInCart = (productId) => cartProducts.some(item => item.id === productId);

  if (loading) {
    return (
      <div className="min-h-screen bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-light text-gray-900 mb-4">Our Collection</h1>
            <div className="w-24 h-0.5 bg-gray-300 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg overflow-hidden animate-pulse">
                <div className="h-64 bg-gray-200"></div>
                <div className="p-4">
                  <div className="h-4 bg-gray-200 rounded mb-3"></div>
                  <div className="h-4 bg-gray-200 rounded mb-4 w-3/4"></div>
                  <div className="flex justify-between items-center mb-4">
                    <div className="h-6 bg-gray-200 rounded w-16"></div>
                    <div className="h-6 bg-gray-200 rounded w-12"></div>
                  </div>
                  <div className="h-10 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center items-center py-16">
            <MoonLoader color="#000" size={30} />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-light text-gray-900 mb-4">Our Collection</h1>
            <div className="max-w-md mx-auto bg-white border border-gray-200 rounded-lg p-8">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Unable to Load</h3>
              <p className="text-gray-500 mb-4">{error}</p>
              <button 
                onClick={() => window.location.reload()}
                className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-light text-gray-900 mb-4">Our Collection</h1>
          <div className="w-24 h-0.5 bg-gray-300 mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Carefully selected items for your everyday life
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-300"
            >
              {/* Product Image */}
              <div className="relative h-64 bg-gray-50 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-contain p-6"
                />
                
                {/* Wishlist Button */}
                <button
                  onClick={() => handleWishlistToggle(product)}
                  className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200 ${
                    isInWishlist(product.id)
                      ? 'bg-red-500 text-white'
                      : 'bg-white text-gray-400 hover:bg-gray-50'
                  }`}
                >
                  <svg 
                    className="w-4 h-4" 
                    fill={isInWishlist(product.id) ? "currentColor" : "none"} 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={1.5} 
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
                    />
                  </svg>
                </button>

                {/* Category */}
                <div className="absolute top-3 left-3">
                  <span className="px-2 py-1 bg-black text-white text-xs font-medium rounded capitalize">
                    {product.category}
                  </span>
                </div>
              </div>

              {/* Product Details */}
              <div className="p-4">
                <h3 className="font-normal text-gray-900 text-sm mb-3 line-clamp-2 leading-tight">
                  {product.title}
                </h3>
                
                {/* Rating and Price */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                      <span className="text-xs text-gray-600 font-medium">
                        {product.rating?.rate}
                      </span>
                    </div>
                  </div>
                  <span className="text-lg font-medium text-gray-900">
                    ${product.price}
                  </span>
                </div>

                {/* Action Button */}
                <button
                  onClick={() => handleAddToCart(product)}
                  disabled={isInCart(product.id)}
                  className={`w-full py-2 px-4 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    isInCart(product.id)
                      ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                      : 'bg-black text-white hover:bg-gray-800'
                  }`}
                >
                  {isInCart(product.id) ? 'Already in Cart' : 'Add to Cart'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4 px-6 py-3 bg-gray-50 rounded-lg">
            <span className="text-sm text-gray-600">Showing</span>
            <span className="px-3 py-1 bg-black text-white text-sm font-medium rounded-full">
              {products.length} products
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;