import React, { useState, useEffect } from "react";
import axios from "axios";
import Logo from "../components/Logo";
import Navigation from "../components/Navigation";
import Product from "../components/Product";


const FilterProducts = () => {

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [filterProducts, setFilterProducts] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("");


     useEffect(() => {
        axios.get("https://fakestoreapi.com/products/categories").then((res) => setCategories(res.data));
        axios.get("https://fakestoreapi.com/products").then((res) => setProducts(res.data));
        if(selectedCategory){
            axios.get(`https://fakestoreapi.com/products/category/${selectedCategory}`).then((res) => setFilterProducts(res.data))
        }
    }, [selectedCategory]);

    
    const onChange = (e) => {
        setSelectedCategory(e.target.value);
    }


    return(
        <div className="Categorie">
            <Logo/>
            <Navigation/>
            <div className="conteneur">
                <select value={selectedCategory} onChange={onChange}>
                    
                    <option>Please select a category</option>
                    {categories.map((c) => {
                        return(
                            <option value={c}>{c}</option>
                        )
                    })}
                </select>
                <div className="titre">
                        <h2>Shop by category</h2>
                        <p>Find what you love in our collections.</p>
                </div>
            {selectedCategory && <button onClick={() => setSelectedCategory("")}>Reset</button>}
            </div>
            {selectedCategory && <h2>{selectedCategory}</h2>}
            
            {selectedCategory ? (
                <div className="products-list">
                {filterProducts.map((p) => (
                    <Product key={p.id} product={p} />   
                ))}
                </div>
            ) : (
                <div className="products-list">
                {products.map((p) => (
                    <Product key={p.id} product={p} />   
                ))}
                </div>
            )}
            
        </div>
    )
}

export default FilterProducts;