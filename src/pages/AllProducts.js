import React, { useState, useEffect } from "react";
import axios from "axios";
import Navigation from "../components/Navigation";
import Product from "../components/Product";
import { useHistory } from "react-router-dom";
import Logo from "../components/Logo";

const AllProducts = () => {

    const [products, setProducts] = useState([]);
    const[mode,setMode]=useState("flex");
    const[position,setPosition]=useState(0);

    const history = useHistory();

    useEffect(() => {
        axios.get("https://fakestoreapi.com/products").then((res) => setProducts(res.data));
    }, []);
    
     const suivant = () => {
        if (position < products.length - 2) {
            setPosition(position + 1);
        }
    }

    const precedent = () => {
        if (position > 0) {
            setPosition(position - 1);
        }
    }

    return(
        <div >
            <Logo/>
            <Navigation mode={mode} setMode={setMode} />
            <div className="bienvenue">
               <h1>Welcome to OnlineStore ♡</h1>
               <p>Discover our products and find your next favorite!</p>
            </div>
             {mode === "flex" ? (
                 <div className="allproducts">
                       {products.map((p) => (
                          <Product product={p} key={p.id} 

                    />
                ))}
            </div>
             ):( <div className="carousel">

                    <button onClick={precedent}
                        disabled={position === 0}>
                        ❮
                    </button>

                    <div className="carousel-products">
                        {products.slice(position, position + 2).map((p) => (
                            <Product product={p} key={p.id} />
                        ))}
                    </div>

                    <button onClick={suivant}
                        disabled={position >= products.length - 2}>
                        ❯
                    </button>

                </div>
            )}

    
           
        </div>
    )
}

export default AllProducts;