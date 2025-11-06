import React from "react";
import { useParams } from "react-router-dom";
import { useSelector,useDispatch } from "react-redux";
import { addToCart } from "../redux/slices/cartSlice";

const SingleProduct = ()=>{
    const {id} = useParams()
    const dispatch = useDispatch()

    const {products} = useSelector((state)=> state.products)
    const product = products.find((item)=> item.id === Number(id))

    if (!product) return <h2 className="text-center mt-10">Sathanam Kanmanilla..</h2>

    return(
        <div className="p-10 gap-10">
            <img src={product.image} className="w-80 h-80 object-contain" alt="" />

            <div>
                <h1 className="text-2xl font-bold mb-3">{product.title}</h1>
                <p className="mb-4">{product.description}</p>
                <h3 className="text-xl font-bold text-green-600 mb-4">{product.price} peisa</h3>
                <button className="bg-blue-700 text-white px-6 py-2 rounded" onClick={()=> dispatch(addToCart(product))}>Kuttayil iduka</button>
            </div>
        </div>
    )
}

export default SingleProduct