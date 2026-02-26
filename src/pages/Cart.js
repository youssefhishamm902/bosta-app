import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { removeFromCart, updateQuantity, clearCart } from '../store/cartSlice';

const Cart = () => {
    const { items } = useSelector((state) => state.cart);
    const dispatch = useDispatch();
    const history = useHistory();

    const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

    if (items.length === 0) {
        return (
            <div className="container mx-auto p-8 text-center bg-white rounded-lg shadow-sm border mt-10">
                <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
                <p className="text-gray-500 mb-8">Looks like you haven't added anything yet.</p>
                <button
                    onClick={() => history.push('/')}
                    className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition"
                >
                    Go Shopping
                </button>
            </div>
        );
    }

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-8">Your Items</h1>
            <div className="flex flex-col lg:flex-row gap-8">
                <div className="flex-1 space-y-4">
                    {items.map((item) => (
                        <div key={item.id} className="bg-white p-4 rounded-lg shadow-sm border flex gap-4 items-center">
                            <img src={item.image} alt={item.title} className="w-24 h-24 object-contain" />
                            <div className="flex-1">
                                <h3 className="font-semibold text-lg line-clamp-1">{item.title}</h3>
                                <p className="text-gray-500 text-sm">{item.category}</p>
                                <div className="mt-2 flex items-center gap-4">
                                    <div className="flex items-center border rounded">
                                        <button
                                            className="px-3 py-1 bg-gray-50 hover:bg-gray-100 disabled:opacity-50"
                                            onClick={() => dispatch(updateQuantity({ id: item.id, quantity: Math.max(1, item.quantity - 1) }))}
                                            disabled={item.quantity <= 1}
                                        >
                                            -
                                        </button>
                                        <span className="px-4 font-medium">{item.quantity}</span>
                                        <button
                                            className="px-3 py-1 bg-gray-50 hover:bg-gray-100"
                                            onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                                        >
                                            +
                                        </button>
                                    </div>
                                    <button
                                        className="text-red-500 hover:text-red-700 font-medium text-sm"
                                        onClick={() => dispatch(removeFromCart(item.id))}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-xl">${(item.price * item.quantity).toFixed(2)}</p>
                                <p className="text-gray-400 text-sm">${item.price.toFixed(2)} each</p>
                            </div>
                        </div>
                    ))}
                    <button
                        className="text-gray-500 hover:text-red-600 transition flex items-center gap-2"
                        onClick={() => dispatch(clearCart())}
                    >
                        🗑 Clear shopping cart
                    </button>
                </div>

                <div className="w-full lg:w-96">
                    <div className="bg-white p-6 rounded-lg shadow-md border sticky top-24">
                        <h2 className="text-xl font-bold mb-6 border-bottom pb-4">Order Summary</h2>
                        <div className="space-y-3">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal ({items.length} items)</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Shipping</span>
                                <span className="text-green-600 uppercase font-medium">Free</span>
                            </div>
                            <hr className="my-4" />
                            <div className="flex justify-between text-xl font-bold">
                                <span>Total</span>
                                <span className="text-blue-600">${subtotal.toFixed(2)}</span>
                            </div>
                        </div>
                        <button className="w-full mt-8 bg-black text-white py-4 rounded-lg font-bold hover:bg-gray-900 transition shadow-lg">
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
