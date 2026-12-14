import React, { useState } from "react";
import { useHistory } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig";
import Logo from "../components/Logo";
import { FaEnvelope, FaLock } from "react-icons/fa";

const Login = () => {

    const history = useHistory();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
            e.preventDefault();
            try {
                await signInWithEmailAndPassword(auth, email, password)
                alert("Connexion établie");
                history.push('/all')
            } catch(error) {
                alert("Crédentiels invalides");
            }
        }

    return(
        <div className="login">
            <Logo/>

            <div className="formulaire">
                
            <h2>Connexion</h2>
            <p>Bienvenue dans votre boutique</p>

           <form onSubmit={handleSubmit}>
             
             <label>Email</label>
             <div className="champ">
                <FaEnvelope/>
           
                <input type="email" placeholder="email" onChange={(e) => setEmail(e.target.value)} required/>
             </div>

            <label>Mot de passe</label>

            <div className="champ">
                <FaLock/>
                <input type="password" placeholder="password" onChange={(e) => setPassword(e.target.value)} required/>
                </div>
                <button type="submit">Se connecter</button>
            </form>
            <hr/>
            <p>Vous n'avez pas compte?</p>
            <button className="secondaire" onClick={() => history.push('/register')}>Créer un compte</button>
        </div>

        </div>
    )
}

export default Login;