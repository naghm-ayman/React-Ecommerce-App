import { Link } from "react-router";
import { useCart } from "../Store/cartStore";
import Container from "../Ui/Container";
import MotionEffect from "../Ui/MotionEffect";
import { useState } from "react";
import { useAuth } from "../Store/authStore";

export default function Checkout() {
    const [paymentMethod, setPaymentMethod] = useState("card");
    const cartItems = useCart((state) => state.cartItems);
    const totalPrice = cartItems.reduce((acc, curr) => acc + curr.price * curr.quantity, 0);
    const user = useAuth((state) => state.user);



    return (
        <MotionEffect>
            <Container>
                <div className="my-14">
                    <h3 className="h3 border-b-3 border-gray-200 pb-6 uppercase mb-10">Checkout</h3>

                    <div className="flex flex-col gap-12 md:flex-row">
                        {/* Left Side: Shipping & Payment Form */}
                        <div className="w-full md:w-[65%] space-y-10">

                            {/* Section 1: Shipping Information */}
                            <section className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <span className="bg-black text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">1</span>
                                    <h4 className="text-xl font-semibold uppercase tracking-tight">Shipping Information</h4>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <input type="text" placeholder="First Name" className="checkout-input" defaultValue={user.firstName}/>
                                    <input type="text" placeholder="Last Name" className="checkout-input" defaultValue={user.lastName}/>
                                    <input type="email" placeholder="Email Address" className="checkout-input md:col-span-2" defaultValue={user.email}/>
                                    <input type="text" placeholder="Street Address" className="checkout-input md:col-span-2" defaultValue={user.address}/>
                                    <input type="text" placeholder="City" className="checkout-input" defaultValue={user.city}/>
                                    <input type="text" placeholder="Postal Code" className="checkout-input" />
                                </div>
                            </section>

                            {/* Section 2: Payment Method */}
                            <section className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <span className="bg-black text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">2</span>
                                    <h4 className="text-xl font-semibold uppercase tracking-tight">Payment Method</h4>
                                </div>

                                <div className="space-y-3">
                                    {/* --- CREDIT CARD OPTION --- */}
                                    <div
                                        onClick={() => setPaymentMethod("card")}
                                        className={`p-5 rounded-2xl border-2 transition-all cursor-pointer ${paymentMethod === "card" ? "border-black bg-gray-50" : "border-gray-100 bg-white"
                                            }`}
                                    >
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center gap-4">
                                                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === "card" ? "border-black" : "border-gray-300"
                                                    }`}>
                                                    {paymentMethod === "card" && <div className="w-2.5 h-2.5 bg-black rounded-full" />}
                                                </div>
                                                <span className="font-bold uppercase text-sm tracking-wide">Credit / Debit Card</span>
                                            </div>
                                            <div className="flex gap-2 text-gray-400 text-xs">
                                                <span>VISA</span> | <span>MC</span>
                                            </div>
                                        </div>

                                        {/* Conditional Fields: Only show if paymentMethod is 'card' */}
                                        {paymentMethod === "card" && (
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 animate-in fade-in slide-in-from-top-2 duration-300">
                                                <div className="md:col-span-2">
                                                    <input type="text" placeholder="Card Number" className="checkout-input" />
                                                </div>
                                                <input type="text" placeholder="MM / YY" className="checkout-input" />
                                                <input type="text" placeholder="CVC" className="checkout-input" />
                                            </div>
                                        )}
                                    </div>

                                    {/* --- CASH OPTION --- */}
                                    <div
                                        onClick={() => setPaymentMethod("cash")}
                                        className={`p-5 rounded-2xl border-2 transition-all cursor-pointer ${paymentMethod === "cash" ? "border-black bg-gray-50" : "border-gray-100 bg-white"
                                            }`}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === "cash" ? "border-black" : "border-gray-300"
                                                }`}>
                                                {paymentMethod === "cash" && <div className="w-2.5 h-2.5 bg-black rounded-full" />}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="font-bold uppercase text-sm tracking-wide">Cash on Delivery</span>
                                                <span className="text-[10px] text-gray-400 uppercase tracking-widest">Pay at your doorstep</span>
                                            </div>
                                        </div>

                                        {paymentMethod === "cash" && (
                                            <div className="mt-4 p-4 bg-orange-50 rounded-xl border border-orange-100 animate-in fade-in duration-300">
                                                <p className="text-xs text-orange-700 leading-relaxed">
                                                    <strong>Note:</strong> Please have the exact amount ready. Our couriers do not always carry change.
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* Right Side: Sticky Order Summary */}
                        <div className="w-full md:w-[35%]">
                            <div className="sticky top-24 bg-linear-to-br from-gray-50 to-gray-100 border border-gray-200 p-8 rounded-3xl shadow-sm space-y-6">
                                <h4 className="text-lg font-bold uppercase border-b border-gray-300 pb-4">In Your Bag</h4>

                                {/* Mini Item List */}
                                <div className="max-h-60 overflow-y-auto space-y-4 pr-2">
                                    {cartItems.map((item) => (
                                        <div key={item.id} className="flex justify-between items-center gap-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-16 h-16 bg-white rounded-lg border border-gray-100 shrink-0">
                                                    <img src={item.thumbnail} alt={item.title} className="w-full h-full object-contain p-1" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-semibold line-clamp-1">{item.title}</p>
                                                    <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                                                </div>
                                            </div>
                                            <p className="text-sm font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="space-y-3 pt-4 border-t border-gray-300">
                                    <div className="flex justify-between text-gray-600">
                                        <span>Subtotal</span>
                                        <span>${totalPrice.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Shipping</span>
                                        <span>$15.00</span>
                                    </div>
                                    <div className="flex justify-between text-xl font-bold pt-3 border-t border-gray-300 text-black">
                                        <span>Total</span>
                                        <span>${(totalPrice + 15).toFixed(2)}</span>
                                    </div>
                                </div>

                                <button className="btn w-full py-3 text-lg uppercase tracking-widest mt-4 md:py-4 md:text-
                                
                            xl">
                                    Complete Purchase
                                </button>

                                <p className="text-[10px] text-center text-gray-400 uppercase tracking-tight">
                                    Secure Encrypted Transaction
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </MotionEffect>
    );
}