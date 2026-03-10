import { configureStore } from "@reduxjs/toolkit";
import selectedProduct, { selectedProductReducers } from "./client/selectedProduct";
import ui, {uiReducers} from "./client/ui";
import user, { userReducers } from "./client/user";
import filter, { filterReducers } from "./client/filter";
import saves, { savesReducers } from "./client/saves";
import currencyInfo, { currencyInfoMiddleware, currencyInfoReducers } from "./server/currencyInfo";
import currency, { currencyReducers } from "./client/currency";
import partners, { partnersMiddleware, partnersReducers } from "./server/partners";
import ads, { adsMiddleware, adsReducers } from "./server/ads";
import product, { productMiddleware, productReducers } from "./server/product";
// import loved, { loveMiddleware, loveReducers } from "./server/loved";
import cart, { cartMiddleware, cartReducers } from "./server/cart";
import auth, { authMiddleware, authReducers } from "./server/auth";
import users, { usersMiddleware, usersReducers } from "./server/user";
import comments, { commentsMiddleware, commentsReducers } from "./server/comments";
// import rate, { rateMiddleware, rateReducers } from "./server/rate";
import storePagination, { storePaginationReducers } from "./client/pagination";
import order, { orderReducers } from "./client/order";
import orders, { ordersMiddleware, ordersReducers } from "./server/order";




export default configureStore({
    reducer: {
        [ui.name]: uiReducers,
        [selectedProduct.name]: selectedProductReducers,
        [user.name]: userReducers,
        [storePagination.name]: storePaginationReducers,
        [filter.name]: filterReducers,
        [saves.name]: savesReducers,
        [currency.name]: currencyReducers,
        [currencyInfo.reducerPath]: currencyInfoReducers,
        [partners.reducerPath]: partnersReducers,
        [ads.reducerPath]: adsReducers,
        [product.reducerPath]: productReducers,
        // [loved.reducerPath]: loveReducers,
        [cart.reducerPath]: cartReducers,
        // [rate.reducerPath]: rateReducers,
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
            // loveMiddleware,
            cartMiddleware,
            authMiddleware, commentsMiddleware,
            // rateMiddleware,
            usersMiddleware, ordersMiddleware
        );
    }
});