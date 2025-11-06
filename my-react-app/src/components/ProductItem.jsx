import React from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import {addToCart} from "../redux/slices/cartSlice"

const ProductItem = ({product})=> {
    const dispatch = useDispatch()

    return (
        <div className="border rounded p-4 shadow">
            <Link to={`/product/${product.id}`}>
            <img src={product.image} alt="" className="w-40 h-40 mx-auto"/>
            <h3 className="font-semibold mt-3">{product.title}</h3>
            <p className="font-bold text-green-600">{product.price}peisa</p>
            </Link>
            <button className="bg-blue-600 text-white px-4 py-2 w-full mt-3 rounded" onClick={()=> dispatch(addToCart(product))}>Perukkuka</button>
        </div>
    )
}

export default ProductItem