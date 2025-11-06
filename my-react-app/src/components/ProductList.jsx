import React from "react";
import ProductItem from "./ProductItem"

const Productlist = ({products})=> {
    return(
        <div className="grid grid-cols-4 gap-5 p-5">
            {products.map((item)=> (
                <ProductItem key={item.id} product={item}/>
            ))}
        </div>
    )
}

export default Productlist