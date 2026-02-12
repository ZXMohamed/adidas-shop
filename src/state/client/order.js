import { createSlice } from "@reduxjs/toolkit";
import cart from "../server/cart";

const order = createSlice({
    name: "order",
    initialState: {
        order: {},
        shipping: {},
        pricing: {}
    },
    reducers: {
        add: (state, action) => {
            state.order[action.payload.id] = action.payload;
        },
        remove: (state, action) => {
            delete state.order[action.payload.id]
        },
        setShipping: (state, action) => {
            
        }
    },
    extraReducers: (builder) => {
        builder.addMatcher(
            cart.endpoints.removeFromCart.matchFulfilled,
            (state, action) => {
                delete state.order[action.meta.arg.originalArgs.id]
            }
        )
    }
});

export const orderReducers = order.reducer;
export const orderActions = order.actions;
export default order;