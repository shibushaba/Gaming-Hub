import React from "react";
import { useSelector,useDispatch } from "react-redux";
import CartItem from "./CartItem"
import {resetCart} from "../redux/slices/cartSlice"

const Cart = ()=> {
    const dispatch = useDispatch()
    const cartItems = useSelector((state)=> state.cart.cartItems)

    const totalAmount = cartItems.reduce(
        (total,item)=> total+item.price * item.quantity,
        0
    )

    if (cartItems.length === 0)
        return <h2 className="text-center text-2xl mt-8">Kotta kaaalyaan monee...</h2>

    return (
        <div className="p-5">
            <h2 className="text-2xl font-bold mb-4 text-center">Ante Kotta...</h2>

            {cartItems.map((item)=> (
                <CartItem key={item.id} product={item}/>
            ))}

            <div className="flex justify-between mt-6">
                <h3 className="text-xl font-bold">Total: {totalAmount.toFixed(2)} peisa</h3>
                <button className="bg-red-600 text-white px-5 py-2 rounded" onClick={()=> dispatch(resetCart())}>Kotta kaaliyakkuka</button>
            </div>
        </div>
    )
}

export default Cart