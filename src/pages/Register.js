import React,{useState} from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { useHistory } from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";
import Logo from "../components/Logo";


const Register = () =>{

    const[email,setEmail] =useState("");
    const[password,setPassword] =useState("");
    const history = useHistory();

    const handleSubmit = async(e) =>{
        e.preventDefault();
        try{await createUserWithEmailAndPassword(auth,email,password)
        alert("Compte crée avec succés");
        history.push("/");
        }catch(error){
        alert("Erreur lors du création de compte");
        }
        
        
    }

    return(
        <div className="register">
            <Logo/>
            <div className="formulaire">


            <h2>Créer un compte</h2>
            <p>Rejoignez notre boutique</p>

            <form onSubmit={handleSubmit}>
                
                <label>Email</label>
                <div className="champ">
                    <FaEnvelope/>
                <input type="email" placeholder="email" onChange={(e) => setEmail(e.target.value)} required/>
                </div>

                <label>Mot de passe</label>
                <div className="champ">
                <FaLock/>
                <input type="password" placeholder="Mot de passe" onChange={(e) => setPassword(e.target.value)} required/>
                </div>
                <button type="submit">Créer le compte</button>
            </form>
            <hr/>
            <p>Vous avez déja un compte?</p>
            <button className="secondaire"onClick={() => history.push('/')}>Se connecter</button>
          </div>

        </div>
    )
}

export default Register;