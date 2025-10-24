import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, Shield, Truck } from 'lucide-react';

const Cart = () => {
    const products = useSelector((state) => state.appReducer.products);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [isProcessing, setIsProcessing] = useState(false);

    // Calculate totals
    const subtotal = products.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal > 100 ? 0 : 9.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    const handleIncrement = (id) => {
        dispatch(incrementQuantity(id));
    };

    const handleDecrement = (id) => {
        dispatch(decrementQuantity(id));
    };

    const handleRemove = (id) => {
        dispatch(removeItem(id));
    };

    const handleClearCart = () => {
        dispatch(clearCart());
    };

    const handleCheckout = async () => {
        setIsProcessing(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 2000));
            navigate('/payment');
        } catch (error) {
            console.error('Checkout failed:', error);
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="min-h-screen bg-white py-8">
            {/* Header */}
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="flex items-center justify-between mb-12">
                    <div className="flex items-center gap-4">
                        <Link 
                            to="/" 
                            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            <span className="font-medium">Back to Shop</span>
                        </Link>
                    </div>
                    <div className="text-center">
                        <h1 className="text-4xl font-bold text-gray-900 mb-2">Shopping Cart</h1>
                        <p className="text-gray-600">
                            {products.length} {products.length === 1 ? 'item' : 'items'} in your cart
                        </p>
                    </div>
                    <div className="w-32"></div> {/* Spacer for balance */}
                </div>

                {products.length > 0 ? (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Cart Items */}
                        <div className="lg:col-span-8">
                            {/* Header */}
                            <div className="flex items-center justify-between mb-6 p-6 bg-gray-50 rounded-2xl">
                                <h2 className="text-2xl font-semibold text-gray-900">Your Items</h2>
                                <button 
                                    onClick={handleClearCart}
                                    className="flex items-center gap-2 px-4 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-xl font-medium transition-colors duration-200"
                                >
                                    <Trash2 className="w-4 h-4" />
                                    Clear All
                                </button>
                            </div>

                            {/* Products List */}
                            <div className="space-y-4">
                                {products.map((item) => (
                                    <div key={item.id} className="group bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
                                        <div className="flex items-center gap-6">
                                            {/* Product Image */}
                                            <div className="relative flex-shrink-0">
                                                <div className="w-24 h-24 bg-gray-100 rounded-xl flex items-center justify-center p-3">
                                                    <img 
                                                        src={item.image} 
                                                        alt={item.title}
                                                        className="w-full h-full object-contain"
                                                    />
                                                </div>
                                                <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold shadow-lg">
                                                    {item.quantity}
                                                </div>
                                            </div>

                                            {/* Product Details */}
                                            <div className="flex-1 min-w-0">
                                                <h3 className="font-semibold text-gray-900 text-lg mb-2 line-clamp-2">
                                                    {item.title}
                                                </h3>
                                                <div className="flex items-center gap-4 mb-3">
                                                    <span className="text-2xl font-bold text-blue-600">
                                                        ${item.price.toFixed(2)}
                                                    </span>
                                                    <span className="text-gray-500">
                                                        ${(item.price * item.quantity).toFixed(2)} total
                                                    </span>
                                                </div>
                                                
                                                {/* Quantity Controls */}
                                                <div className="flex items-center gap-3">
                                                    <button 
                                                        onClick={() => handleDecrement(item.id)}
                                                        className="w-10 h-10 flex items-center justify-center bg-gray-100 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-200 transition-colors"
                                                    >
                                                        <Minus className="w-4 h-4" />
                                                    </button>
                                                    <span className="w-12 text-center text-gray-900 font-semibold text-lg">
                                                        {item.quantity}
                                                    </span>
                                                    <button 
                                                        onClick={() => handleIncrement(item.id)}
                                                        className="w-10 h-10 flex items-center justify-center bg-gray-100 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-200 transition-colors"
                                                    >
                                                        <Plus className="w-4 h-4" />
                                                    </button>
                                                    <button 
                                                        onClick={() => handleRemove(item.id)}
                                                        className="ml-4 flex items-center gap-2 px-3 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors duration-200"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-4">
                            <div className="sticky top-8 space-y-6">
                                {/* Order Summary Card */}
                                <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                                    <h3 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h3>
                                    
                                    <div className="space-y-4 mb-6">
                                        <div className="flex justify-between text-gray-600">
                                            <span>Subtotal</span>
                                            <span className="font-semibold">${subtotal.toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-between text-gray-600">
                                            <span>Shipping</span>
                                            <span className={shipping === 0 ? 'text-green-600 font-semibold' : 'font-semibold'}>
                                                {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                                            </span>
                                        </div>
                                        <div className="flex justify-between text-gray-600">
                                            <span>Tax</span>
                                            <span className="font-semibold">${tax.toFixed(2)}</span>
                                        </div>
                                        <div className="border-t border-gray-200 pt-4">
                                            <div className="flex justify-between text-xl font-bold text-gray-900">
                                                <span>Total</span>
                                                <span>${total.toFixed(2)}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <button 
                                        onClick={handleCheckout}
                                        disabled={isProcessing}
                                        className="w-full bg-blue-600 text-white py-4 px-6 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                                    >
                                        {isProcessing ? (
                                            <div className="flex items-center justify-center gap-3">
                                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                Processing...
                                            </div>
                                        ) : (
                                            'Proceed to Checkout'
                                        )}
                                    </button>
                                </div>

                                {/* Trust Badges */}
                                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3">
                                            <Shield className="w-5 h-5 text-green-600" />
                                            <div>
                                                <div className="font-semibold text-gray-900">Secure Payment</div>
                                                <div className="text-sm text-gray-600">Your data is protected</div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <Truck className="w-5 h-5 text-blue-600" />
                                            <div>
                                                <div className="font-semibold text-gray-900">Free Shipping</div>
                                                <div className="text-sm text-gray-600">On orders over $100</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Continue Shopping */}
                                <Link 
                                    to="/" 
                                    className="block w-full border-2 border-gray-300 text-gray-700 py-3 px-6 rounded-xl font-semibold hover:border-blue-400 hover:bg-blue-50 transition-all duration-200 text-center"
                                >
                                    Continue Shopping
                                </Link>
                            </div>
                        </div>
                    </div>
                ) : (
                    /* Empty Cart State */
                    <div className="max-w-2xl mx-auto text-center py-16">
                        <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-8">
                            <ShoppingBag className="w-16 h-16 text-gray-400" />
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
                        <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">
                            Looks like you haven't added any items to your cart yet. Start shopping to find amazing products!
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link 
                                to="/" 
                                className="inline-flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-all duration-200 shadow-lg"
                            >
                                <ShoppingBag className="w-5 h-5" />
                                Start Shopping
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Cart;