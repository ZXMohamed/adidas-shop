import { configureStore } from "@reduxjs/toolkit";
import selectedProduct, { selectedProductReducers } from "./client/selectedProduct";
import ui, {uiReducers} from "./client/ui";
import user, { userReducers } from "./client/user";
import store, { storeReducers } from "./client/store";
import filter, { filterReducers } from "./client/filter";
import saves, { savesReducers } from "./client/saves";
import comments, { commentsReducers } from "./client/comments";
import currencyInfo, { currencyInfoMiddleware, currencyInfoReducers } from "./server/currencyInfo";
import currency, { currencyReducers } from "./client/currency";
import partners, { partnersMiddleware, partnersReducers } from "./server/partners";
import ads, { adsMiddleware, adsReducers } from "./server/ads";
import product, { productMiddleware, productReducers } from "./server/product";
import loved, { loveMiddleware, loveReducers } from "./server/loved";
import cart, { cartMiddleware, cartReducers } from "./server/cart";
import auth, { authMiddleware, authReducers } from "./server/auth";
import users, { usersMiddleware, usersReducers } from "./server/user";




export default configureStore({
    reducer: {
        [ui.name]: uiReducers,
        [selectedProduct.name]: selectedProductReducers,
        [user.name]: userReducers,
        [store.name]: storeReducers,
        [filter.name]: filterReducers,
        [saves.name]: savesReducers,
        [comments.name]: commentsReducers,
        [currency.name]: currencyReducers,
        [currencyInfo.reducerPath]: currencyInfoReducers,
        [partners.reducerPath]: partnersReducers,
        [ads.reducerPath]: adsReducers,
        [product.reducerPath]: productReducers,
        [loved.reducerPath]: loveReducers,
        [cart.reducerPath]: cartReducers,
        [auth.reducerPath]: authReducers,
        [users.reducerPath]: usersReducers
    },
    middleware: (defaultMiddleware) => { 
        return defaultMiddleware().concat(currencyInfoMiddleware, partnersMiddleware, adsMiddleware, productMiddleware, loveMiddleware, cartMiddleware, authMiddleware, usersMiddleware);
    }
});