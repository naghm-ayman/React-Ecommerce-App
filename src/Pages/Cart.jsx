import { Link } from "react-router";
import { useCart } from "../Store/cartStore"
import toast from "react-hot-toast";

import Loader from "../Ui/Loader";
import Container from '../Ui/Container'
import MotionEffect from "../Ui/MotionEffect";


export default function Cart() {
    const cartItems = useCart((state) => state.cartItems);
    const incrementCart = useCart((state) => state.increaseQuantity);
    const removeItem = useCart((state) => state.removeFromCart);
    const resetCart = useCart((state) => state.resetCart);
    const cartNotEmpty = cartItems.length > 0
    const totalPrice = useCart((state) => state.cartItems.reduce((acc, curr) => acc + curr.price * curr.quantity, 0))

    if (!cartItems) return <Loader />
    return (
        <MotionEffect>

            <Container>
                {!cartNotEmpty ? <div className="flex flex-col items-center mt-10 gap-8">
                    <h3 className="font-bold text-3xl text-center md:text-4xl">Your Shopping Cart is Empty 😔</h3>
                    <Link to='/' className="btn py-2 px-4 text-2xl ">Go Shopping!!</Link>
                </div> : <div className="flex flex-col gap-16 md:flex-row my-14">
                    <div className="w-full md:w-3/4">
                        <h3 className="h3 border-b-3 border-gray-200 pb-6 uppercase">My Shopping Cart</h3>
                        {cartItems.map((item, i) => <li key={i} className="flex items-center justify-between gap-4 py-4 border-b border-gray-200">
                            <div className="flex gap-3 items-center ">

                                <Link to={`/products/${item.id}`} className="flex h-20 w-20 md:h-32 md:w-32 items-center justify-center shrink-0">
                                    <img src={item.thumbnail} alt={item.title} />
                                </Link>

                                <div className="text-sm space-y-0.5">
                                    <h5 className="font-semibold text-sm md:text-xl">{item.title}</h5>
                                    <p>QTY: {item.quantity}</p>
                                    <p className="text-xs ">Item No: {item.sku}</p>
                                    <div className="text-xs text-red-400">{item.shippingInformation}</div>
                                    <h5 className="space-x-1.5 font-medium">
                                        <span onClick={() => {
                                            removeItem(item.id);
                                            toast.success(`${item.title} removed from cart`);
                                        }} className="cursor-pointer hover:text-red-700">Remove</span>  |
                                        <span onClick={() => {
                                            incrementCart(item.id);
                                            toast.success('Item Quantity increased');
                                        }} className="cursor-pointer hover:text-gray-900">+1</span></h5>

                                </div>
                            </div>
                            <h4 className="font-semibold text-lg md:text-xl">${item.price}</h4>
                        </li>)}
                        {cartNotEmpty && <div className="flex gap-3.5 text-lg my-3 font-semibold">
                            <button className="btn px-4 py-2 " onClick={resetCart}>Reset Cart</button>
                            <Link to="/" className="btn px-4 py-2 ">Continoue Shopping</Link>
                        </div>}

                    </div>

                    <div className="w-full h-fit md:w-1/4 bg-gray-200 border border-gray-300 p-5 space-y-2.5">
                        <h4 className="border-b-3 border-black pb-5 uppercase font-semibold">Order Summary</h4>
                        <div className="flex justify-between items-center">
                            <div className="space-y-1">
                                <h3 className="uppercase text-lg font-medium"> SubTotal</h3>
                                <h4>Shipping Fee</h4>
                                <h4>Sales Tax</h4>
                            </div>
                            <div className="space-y-1 text-end">
                                <h3 className="uppercase text-lg font-medium"> ${(totalPrice).toFixed(2)}</h3>
                                <h4>$15</h4>
                                <h4>TBD</h4>
                            </div>
                        </div>
                        <div className="flex justify-between border-y-3 border-black py-3 uppercase font-semibold">

                            <h4>total price</h4>
                            <h4> ${(totalPrice + 15).toFixed(2)} </h4>
                        </div>

                        <Link to="/checkOut">
                        <button className='btn text-lg capitalize p-2 mt-3 w-full text-center'>Continoue to Checkout</button></Link>

                    </div>

                </div>}


            </Container>
        </MotionEffect>
    )
}
