
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useHistory,useParams } from "react-router-dom";
import Logo from "../components/Logo";
import {auth}from "../firebaseConfig"

const ProductDetails= () => {

    const {id} = useParams();
    console.log("id du product:",id)
    const [detail, setDetail] = useState({});
    const [rating, setrating] = useState({});
    const history = useHistory();

useEffect(() => {
        axios.get(`https://fakestoreapi.com/products/${id}`).then((res) => {
            console.log(res.data);
            setDetail(res.data);
            setrating(res.data.rating);
            
        })
        .catch((error) =>{console.log("erreur:",error);
     });
    }, [id]);


    const addToCart =() =>{
        if(!auth.currentUser){
            alert("Pleasure login firt");
            return;
        }

        const produit = {
            emailUser:auth.currentUser.email,
            productId:detail.id,
            image:detail.image,
            title:detail.title,
            price:detail.price
        };
         axios.post("http://localhost:3008/cart",produit)
            
        .then(() => {
           alert("Product added to cart");
        });
       
    }



    return(
        <div className="detailproduct">
            <Logo/>
            <button className="back" onClick={() => history.goBack()}>Back</button>
           
            <div className="details">
                
                <img src={detail.image} alt={detail.title} />

                <div className="information">

                <h2>{detail.title}</h2>

                <h3 className="categorie">{detail.category}</h3>

                <h3 className="prix">{detail.price} $</h3>

                <p>{detail.description}</p>
                <div className="rating">
                    <span> ★ {rating.rate} /5</span>
                    <span>{rating.count} reviews</span> 
                </div>
                <button className="ajouter" onClick={addToCart}>Add to cart</button>
               </div>
                
            </div>
            
        </div>
    )
}

export default ProductDetails;