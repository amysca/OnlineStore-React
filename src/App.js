import React from "react";
import { BrowserRouter, Switch, Route } from "react-router-dom";
import PrivateRoute from "./components/PrivateRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AllProducts from "./pages/AllProducts";
import SortProducts from "./pages/SortProducts";
import FilterProducts from "./pages/FilterProducts";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

const App = () => {
    return(
        <BrowserRouter>
           <Switch>
            <Route path="/" exact component={Login} />
            <Route path="/register" exact component={Register} />
            <PrivateRoute path="/all" exact component={AllProducts}/>
            <PrivateRoute path="/sort" exact component={SortProducts}/>
            <PrivateRoute path="/categorie" exact component={FilterProducts}/>
            <PrivateRoute path="/details/:id" exact component={ProductDetails} />
            <PrivateRoute path="/Cart" exact component={Cart}/>
            <PrivateRoute path="/checkout" exact component={Checkout}/>
            

           </Switch>
        </BrowserRouter>
    )
}

export default App;