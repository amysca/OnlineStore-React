import React, { useState, useEffect } from "react";
import axios from "axios";
import Navigation from "../components/Navigation";
import Product from "../components/Product";
import Logo from "../components/Logo";


const SortProducts = () => {

     const [data, setData] = useState([]);
     const [filter, setFilter] = useState([]);
     const [tri, setTri] = useState("");
    
    useEffect(() => {
        axios.get("https://fakestoreapi.com/products").then((res) => setData(res.data));
    }, []);
    useEffect(() => {
        if(tri ==="asc"){
            setFilter([...data].sort((a,b) =>a.price -b.price))
        }
        if(tri ==="desc"){
            setFilter([...data].sort((a,b) =>b.price -a.price))
        }
        
        
    }, [data,tri]);
    

    return(
        <div className="sortproducts">
            <Logo />
            <Navigation />
            <div className="conteneur" onChange={(e) => setTri(e.target.value)}>
                <div className="titre">
                    <h2>Sort by price</h2>
                    <p>Find products that fit your budget</p>
                </div>
                <input type="radio" name="ordre" value="asc"/>Price low to high
                <input type="radio" name="ordre" value="desc"/>Price high to low
            </div>

            {tri ==="" &&<h2>Please select an option</h2>}
            {tri ==="asc" &&<h2>Price low to high</h2>}
            {tri ==="desc" &&<h2>Price high to low</h2>}
            <div className="allproducts">
                {tri && filter.map((p) =>( <Product product={p} key={p.id}  />
             ))}
                        
            </div>
        </div>
    )
}

export default SortProducts;