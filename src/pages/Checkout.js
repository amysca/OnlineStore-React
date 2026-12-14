import React, { useState, useEffect } from "react";
import axios from "axios";
import Logo from "../components/Logo";
import Navigation from "../components/Navigation";
import { auth } from "../firebaseConfig";
import { onAuthStateChanged } from "firebase/auth";
import { useHistory } from "react-router-dom";

const Checkout = () => {

    const history = useHistory();

    const [products, setProducts] = useState([]);
    const [emailUser, setEmailUser] = useState("");
    const [paiement, setPaiement] = useState("card");

    useEffect(() => {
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

    useEffect(() => {
        if (emailUser) {
            axios.get("http://localhost:3008/cart", {
                params: { emailUser: emailUser }
            }).then((res) => {
                setProducts(res.data);
            });
        }
    }, [emailUser]);

    const total = products.reduce(
        (somme, p) => somme + p.price, 0
    );

    const confirmer = (e) => {
        e.preventDefault();
        alert("Payment simulation successful!");
    }

    return (
        <div className="checkout">

            <Logo/>
            <Navigation/>

            <h2>Checkout</h2>

            <form className="checkout-container"
                  onSubmit={confirmer}>

                <div className="billing">

                    <h3>Billing Information</h3>

                    <label>Full name</label>
                    <input type="text"
                           placeholder="Enter your full name"
                           required/>

                    <label>Email address</label>
                    <input type="email"
                           value={emailUser}
                           readOnly/>

                    <label>Shipping address</label>
                    <input type="text"
                           placeholder="Enter your address"
                           required/>

                    <label>City</label>
                    <input type="text"
                           placeholder="Enter your city"
                           required/>

                    <label>Postal code</label>
                    <input type="text"
                           placeholder="Enter your postal code"
                           required/>

                    <h3>Payment Method</h3>

                    <div className="payment-method">

                        <label>
                            <input type="radio"
                                   name="payment"
                                   value="card"
                                   checked={paiement === "card"}
                                   onChange={(e) => setPaiement(e.target.value)}/>
                            Credit Card
                        </label>

                        <label>
                            <input type="radio"
                                   name="payment"
                                   value="paypal"
                                   checked={paiement === "paypal"}
                                   onChange={(e) => setPaiement(e.target.value)}/>
                            PayPal
                        </label>

                    </div>

                    <small>
                        Demo only. No real payment will be processed.
                    </small>

                </div>

                <div className="order-summary">

                    <h3>Order Summary</h3>

                    {products.map((p) => {
                        return (
                            <div className="checkout-product" key={p.id}>

                                <img src={p.image} alt={p.title}/>

                                <span>{p.title}</span>

                                <strong>{p.price} $</strong>

                            </div>
                        )
                    })}

                    <div className="montant">
                        <span>Subtotal</span>
                        <span>{total.toFixed(2)} $</span>
                    </div>

                    <div className="montant">
                        <span>Shipping</span>
                        <span>Free</span>
                    </div>

                    <div className="montant montant-final">
                        <strong>Total</strong>
                        <strong>{total.toFixed(2)} $</strong>
                    </div>

                    <button className="pay-btn"
                            type="submit"
                            disabled={products.length === 0}>
                        Pay {total.toFixed(2)} $
                    </button>

                    <small>Payment demonstration</small>

                    <button className="back-btn"
                            type="button"
                            onClick={() => history.push("/cart")}>
                        Back to cart
                    </button>

                </div>

            </form>

        </div>
    )
}

export default Checkout;