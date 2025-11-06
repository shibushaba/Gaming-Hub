import React from "react";
import { useDispatch } from "react-redux";
import { increaseQty,decreaseQty,removeFromCart } from "../redux/slices/cartSlice";

const CartItem = ({product})=> {
    const dispatch = useDispatch()

    return (
        <div className="flex justify-between items-center p-4 border-b">
            <div className="flex items-center gap-4">
                <img src={product.image} className="w-20 h-20 object-contain" alt="" />
                <div>
                    <h3 className="font-semibold">{product.title.slice(0,40)}...</h3>
                    <p className="font-bold">{product.price} peisa</p>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <button className="px-3 py-1 border rounded" onClick={()=> dispatch(increaseQty(product.id))}> + </button>
                <span>{product.quantity}</span>
                <button className="px-3 py-1 border rounded" onClick={()=> dispatch(decreaseQty(product.id))}> - </button>
            </div>

            <button className="bg-red-600 text-white px-3 py-1 rounded" onClick={()=> dispatch(removeFromCart(product.id))}> x </button>
        </div>
    )
}

export default CartItem