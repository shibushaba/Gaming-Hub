import { createSlice } from "@reduxjs/toolkit";

const productSlice = createSlice({
    name: "products",
    initialState: {
        products: [],
        loading: false,
        error: null,
    },
    reducers: {
        setLoading: (state, action) => {
            state.loading = action.payload
        },
        setProducts: (state, action) => {
            state.products = action.payload
        },
        setError: (state, action) => {
            state.error = action.payload
        }
    }
})

export const {setProducts, setLoading, setError} = productSlice.actions

export const fetchProducts = () => async (dispatch) =>{
    dispatch(setLoading(true));
    try {
        const res = await fetch("https://fakestoreapi.com/products")
        const data = await res.json()
        dispatch(setProducts(data))
    } catch (err) {
        dispatch(setError("Failed to fetch data!"))
    } finally {
        dispatch(setLoading(false))
    }
}

export default productSlice.reducer