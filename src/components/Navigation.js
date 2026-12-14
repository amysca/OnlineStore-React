import React from "react";
import { NavLink } from "react-router-dom";
import { BsGridFill } from "react-icons/bs";
import { MdViewCarousel } from "react-icons/md";
import { BsBagHeartFill } from "react-icons/bs";
import { useHistory } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebaseConfig";



const Navigation = (props) => {
     const { mode, setMode } = props;
     const history = useHistory();
     const logout = () =>{
     signOut(auth).then(() =>{
        history.push("/");
    })
}
    return(
        <div className="navigation">
            <NavLink exact to="/all" activeClassName="nav-active">
                All
            </NavLink>
            <NavLink exact to="/sort" activeClassName="nav-active">
                Sort
            </NavLink>
            <NavLink exact to="/categorie" activeClassName="nav-active">
                Categorie
            </NavLink>
            <NavLink exact to="/cart" activeClassName="nav-active">
                 <BsBagHeartFill />
            </NavLink>
           <div className="actions">

            {setMode && (
                <div className="affichage">

                    <button
                        title="Flex"
                        className={mode === "flex" ? "active" : ""}
                        onClick={() => setMode("flex")}>
                        <BsGridFill />
                    </button>

                    <button
                        title="Carousel"
                        className={mode === "carousel" ? "active" : ""}
                        onClick={() => setMode("carousel")}>
                        <MdViewCarousel />
                    </button>

                </div>
            )}
            <button className="logout" onClick={logout}>log out</button>
            </div>
           

        </div>
    )
}

export default Navigation;