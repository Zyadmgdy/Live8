import React from 'react';
import { Link } from 'react-router-dom';

const OrderSuccess = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-green-900 to-emerald-800 flex items-center justify-center p-4">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8 text-center max-w-md w-full">
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h2 className="text-3xl font-bold text-white mb-4">Order Confirmed!</h2>
                <p className="text-green-200 mb-2">Thank you for your purchase.</p>
                <p className="text-green-200 mb-6">Your order has been successfully processed.</p>
                
                <div className="space-y-4 mt-8">
                    <Link
                        to="/"
                        className="block w-full bg-white/20 text-white px-6 py-3 rounded-xl border border-white/30 hover:bg-white/30 transition-all duration-200"
                    >
                        Continue Shopping
                    </Link>
                    <button className="text-green-300 text-sm hover:text-green-100 transition-colors duration-200">
                        Order #{(Math.random() * 1000000).toFixed(0)}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OrderSuccess;