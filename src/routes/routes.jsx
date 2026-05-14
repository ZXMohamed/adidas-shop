import React from 'react'
import { lazy } from "react";
import { Navigate, Outlet, Route, Routes } from "react-router";
import AuthState from "../components/guards/authState";
import RequireAuth from "../components/guards/requireAuth";

const Home = lazy(() => import("../components/pages/home/home"));
const Store = lazy(() => import("../components/pages/store/store"));
const Notfound = lazy(() => import("../components/pages/notfound/notfound"));
const Product = lazy(() => import("../components/pages/product/product"));
const ProductDetails = lazy(() => import("../components/organisms/productDetails"));
const ProductComments = lazy(() => import("../components/organisms/productComments"));
const Loved = lazy(() => import("../components/pages/loved/loved"));
const Signup = lazy(() => import("../components/pages/signup/signup"));
const ForgetPassword = lazy(() => import("../components/pages/forgetPassword/forgetPassword"));
const Cart = lazy(() => import("../components/pages/cart/cart"));
const Orders = lazy(() => import("../components/pages/orders/orders"));


function PageRoutes() {
    return (
        <Routes>
            <Route path="/" element={ <AuthState /> }>
                <Route index element={ <Home /> } />

                <Route path="store" element={ <Outlet /> }>
                    <Route index element={ <Store /> } />
                    <Route path=":slug?/:id" element={ <Product /> }>
                        <Route index element={ <Navigate to="details" /> } />
                        <Route path="details" element={ <ProductDetails /> } />
                        <Route path="comments" element={ <ProductComments /> } />
                    </Route>
                </Route>

                <Route element={ <RequireAuth /> }>
                    <Route path="orders" element={ <Orders /> } />
                    <Route path="cart" element={ <Cart /> } />
                    <Route path="loved" element={ <Loved /> } />
                </Route>

                <Route path="signup" element={ <Signup /> } />
                <Route path="forget_password" element={ <ForgetPassword /> } />

                <Route path="*" element={ <Notfound /> } />
            </Route>
        </Routes>
    )
}

export default PageRoutes