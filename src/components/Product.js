import React from "react";
import { useHistory } from "react-router-dom";



const Product= (props) => {
    const { product } = props;
    const history = useHistory();



    return(
        <div className="product">
            <img src={product.image} alt="image" />
            <h2>{product.title}</h2>
            <h2>{product.price} $</h2>
            <p>{product.description}</p>
            <button onClick={() => history.push(`/details/${product.id}`)}>View item</button>
            
        </div>
    )
}

export default Product;