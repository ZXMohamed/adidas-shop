import { configureStore } from "@reduxjs/toolkit";
import ui, {uiReducers} from "./client/ui";
import filter, { filterReducers } from "./client/filter";
import currencyInfo, { currencyInfoMiddleware, currencyInfoReducers } from "./server/currencyInfo";
import currency, { currencyReducers } from "./client/currency";
import partners, { partnersMiddleware, partnersReducers } from "./server/partners";
import ads, { adsMiddleware, adsReducers } from "./server/ads";
import product, { productMiddleware, productReducers } from "./server/product";
import cart, { cartMiddleware, cartReducers } from "./server/cart";
import auth, { authMiddleware, authReducers } from "./server/auth";
import users, { usersMiddleware, usersReducers } from "./server/user";
import comments, { commentsMiddleware, commentsReducers } from "./server/comments";
import storePagination, { storePaginationReducers } from "./client/pagination";
import order, { orderReducers } from "./client/order";
import orders, { ordersMiddleware, ordersReducers } from "./server/order";




export default configureStore({
    reducer: {
        [ui.name]: uiReducers,
        [storePagination.name]: storePaginationReducers,
        [filter.name]: filterReducers,
        [currency.name]: currencyReducers,
        [currencyInfo.reducerPath]: currencyInfoReducers,
        [partners.reducerPath]: partnersReducers,
        [ads.reducerPath]: adsReducers,
        [product.reducerPath]: productReducers,
        [cart.reducerPath]: cartReducers,
        [auth.reducerPath]:authReducers,
        [comments.reducerPath]: commentsReducers,
        [users.reducerPath]: usersReducers,
        [order.name]: orderReducers,
        [orders.reducerPath]:ordersReducers
    },
    middleware: (defaultMiddleware) => { 
        return defaultMiddleware().concat(
            currencyInfoMiddleware, partnersMiddleware,
            adsMiddleware, productMiddleware,
            cartMiddleware,
            authMiddleware, commentsMiddleware,
            usersMiddleware, ordersMiddleware
        );
    }
});