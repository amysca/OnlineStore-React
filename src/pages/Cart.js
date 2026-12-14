import React, { useState, useEffect } from "react";
import axios from "axios";
import Logo from "../components/Logo";
import Navigation from "../components/Navigation";
import { auth } from "../firebaseConfig";
import { onAuthStateChanged } from "firebase/auth";
import { useHistory } from "react-router-dom";

const Cart = () => {

    const [products, setProducts] = useState([]);
    const [emailUser, setEmailUser] = useState("");
    const history = useHistory();

    useEffect(() => {//recupere l'email de l'utilisateur connecter
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                setEmailUser(user.email);
            } else {
                setEmailUser("");
                setProducts([]);
            }
        });

        return unsubscribe;
    }, []);

    const getProducts = () => {//les produit de l'utilisateur
        if (emailUser) {
            axios.get("http://localhost:3008/cart", {
                params: { emailUser: emailUser }//recupere uniquement les produit assosie au courriel de l'utilisateur connecter
            }).then((res) => {
                setProducts(res.data);
            });
        }
    }

    useEffect(() => {
        getProducts();
    }, [emailUser]);

    const supprimer = (id) => {
        axios.delete(`http://localhost:3008/cart/${id}`)
            .then(() => {
                getProducts();
            });
    }

    const total = products.reduce((somme, p) => somme + p.price, 0);

    return(
        <div className="cart">

            <Logo/>
            <Navigation/>

            <h2>My Shopping Cart</h2>

            {products.length === 0 && 
                <h3>Votre panier est vide</h3>
            }

            <div className="cart-list">

                {products.map((p) => {
                    return(
                        <div className="cart-product" key={p.id}>

                            <img src={p.image} alt={p.title}/>

                            <div className="information">
                                <h3>{p.title}</h3>
                                <h3 className="prix">{p.price} $</h3>
                            </div>

                            <button onClick={() => supprimer(p.id)}>
                                Remove
                            </button>

                        </div>
                    )
                })}

            </div>

            {products.length > 0 &&
                <div className="total">
                    <h3>Order Summary</h3>
                    <div className="montant">
                        <span>Subtotal</span>
                        <h2>{total.toFixed(2)} $</h2>
                    </div>
                    <div className="montant">
                        <span>Shipping</span>
                        <span>Free</span>   
                    </div>
                    <div className=" montant montant-final">
                        <strong>Total</strong>
                        <strong>{total.toFixed(2)} $</strong>
                    
                    </div>
                    
                    <button className="paiement"
                    onClick={() => history.push("/checkout")}>
                    Continue to payment
                </button>
                                    <small>Payment coming soon</small>
                </div>
            }

        </div>
    )
}

export default Cart;