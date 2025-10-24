import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeFromWishlist, clearWishlist } from '../Redux/wishlistSlice';
import { addToCart } from '../Redux/appSlice';

const Wishlist = () => {
    const wishlistItems = useSelector((state) => state.wishlistReducer?.items || []);
    const cartItems = useSelector((state) => state.appReducer?.products || []);
    const dispatch = useDispatch();

    const handleRemoveFromWishlist = (id) => {
        dispatch(removeFromWishlist(id));
    };

    const handleClearWishlist = () => {
        dispatch(clearWishlist());
    };

    const handleMoveToCart = (item) => {
        const isInCart = cartItems.some(cartItem => cartItem.id === item.id);
        
        if (!isInCart) {
            dispatch(addToCart({ ...item, quantity: 1 }));
            dispatch(removeFromWishlist(item.id));
        }
    };

    const isInCart = (itemId) => cartItems.some(item => item.id === itemId);

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-cyan-50 py-8">
            {/* Animated Background Elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-32 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
                <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                {/* Header */}
                <div className="mb-16 text-center">
                    <div className="inline-flex items-center justify-center w-24 h-24 bg-white/80 backdrop-blur-md rounded-3xl shadow-lg border border-white/60 mb-8">
                        <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
                            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"/>
                            </svg>
                        </div>
                    </div>
                    <h1 className="text-5xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-4">
                        Your Wishlist
                    </h1>
                    <p className="text-gray-600 text-xl">
                        {wishlistItems.length} cherished {wishlistItems.length === 1 ? 'item' : 'items'}
                    </p>
                </div>

                {wishlistItems.length > 0 ? (
                    <div className="max-w-7xl mx-auto">
                        {/* Header Actions */}
                        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-12 p-8 bg-white/80 backdrop-blur-md rounded-3xl shadow-lg border border-white/60">
                            <div className="flex items-center gap-4">
                                <h2 className="text-3xl font-bold text-gray-800">Saved Items</h2>
                                <span className="px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full text-sm font-medium shadow-lg">
                                    {wishlistItems.length} items
                                </span>
                            </div>
                            <div className="flex gap-3">
                                <button 
                                    onClick={handleClearWishlist}
                                    className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl font-medium hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 shadow-md"
                                >
                                    Clear All
                                </button>
                                <Link 
                                    to="/"
                                    className="px-6 py-3 bg-white text-gray-700 border-2 border-gray-200 rounded-xl font-medium hover:border-purple-400 hover:bg-purple-50 transition-all duration-200"
                                >
                                    Continue Shopping
                                </Link>
                            </div>
                        </div>

                        {/* Wishlist Items Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                            {wishlistItems.map((item) => (
                                <div key={item.id} className="group bg-white/80 backdrop-blur-md rounded-3xl shadow-lg border border-white/60 overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                                    {/* Product Image */}
                                    <div className="relative h-60 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
                                        <img 
                                            src={item.image} 
                                            alt={item.title}
                                            className="w-full h-full object-contain p-6 group-hover:scale-110 transition-transform duration-500"
                                        />
                                        <button 
                                            onClick={() => handleRemoveFromWishlist(item.id)}
                                            className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg hover:bg-red-500 hover:text-white transition-all duration-300 border border-white/60"
                                        >
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/>
                                            </svg>
                                        </button>
                                    </div>

                                    {/* Product Details */}
                                    <div className="p-6">
                                        <h3 className="font-semibold text-gray-800 text-sm mb-3 line-clamp-2 leading-tight group-hover:text-purple-600 transition-colors">
                                            {item.title}
                                        </h3>
                                        <div className="flex items-center justify-between mb-4">
                                            <span className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                                                ${item.price}
                                            </span>
                                            {item.rating && (
                                                <div className="flex items-center gap-1">
                                                    <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                                                    </svg>
                                                    <span className="text-sm text-gray-600 font-medium">
                                                        {item.rating.rate}
                                                    </span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Action Button */}
                                        <button 
                                            onClick={() => handleMoveToCart(item)}
                                            disabled={isInCart(item.id)}
                                            className={`w-full py-3 px-4 rounded-xl font-medium transition-all duration-200 ${
                                                isInCart(item.id)
                                                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                                    : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:shadow-lg transform hover:-translate-y-0.5 shadow-md'
                                            }`}
                                        >
                                            {isInCart(item.id) ? '✓ In Cart' : 'Move to Cart'}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    /* Empty Wishlist State */
                    <div className="max-w-2xl mx-auto">
                        <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-lg border border-white/60 p-16 text-center">
                            <div className="w-32 h-32 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-8 border border-white/60">
                                <svg className="w-16 h-16 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"/>
                                </svg>
                            </div>
                            
                            <h3 className="text-3xl font-bold text-gray-800 mb-4">Your Wishlist is Empty</h3>
                            <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">
                                Start saving your favorite items to keep them close and shop later
                            </p>
                            
                            <Link 
                                to="/" 
                                className="inline-flex items-center gap-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 shadow-lg"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                                Discover Amazing Products
                            </Link>
                        </div>
                    </div>
                )}
            </div>

            <style jsx>{`
                .animation-delay-2000 {
                    animation-delay: 2s;
                }
                .animation-delay-4000 {
                    animation-delay: 4s;
                }
            `}</style>
        </div>
    );
};

export default Wishlist;