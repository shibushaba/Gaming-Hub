import React,{useEffect} from "react";
import { useDispatch,useSelector } from "react-redux";
import { fetchProducts } from "../redux/slices/productSlice";
import Productlist from "../components/ProductList"

const Home = ()=> {
    const dispatch = useDispatch()
    const {products,loading, error} = useSelector((state)=> state.products)

    useEffect(()=> {
        dispatch(fetchProducts())
    },[])

    if (loading) return <h2 className="text-center">Loading....</h2>
    if (error) return <h2 className="text-center">{error}</h2>

    return <Productlist products={products}/>
}

export default Home