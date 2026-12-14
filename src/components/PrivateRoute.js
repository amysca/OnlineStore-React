import React, { useState, useEffect } from "react";
import { Route, Redirect } from "react-router-dom";
import { auth } from "../firebaseConfig";
import { onAuthStateChanged } from "firebase/auth";

const PrivateRoute = (props) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
             console.log("Utilisateur connecté :", user);
            setUser(user);
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    if (loading) {
        return <p>Loading...</p>;
    }

    if (!user) {
        return <Redirect to="/" />;
    }

    return <Route {...props} />;
}

export default PrivateRoute;