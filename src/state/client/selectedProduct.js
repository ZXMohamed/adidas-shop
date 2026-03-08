import { createSlice } from "@reduxjs/toolkit";
import product from "../server/product";


const selectedProduct = createSlice({
    name: "selectedProduct",
    initialState: {
        id: null,
        data: null,
    },
    reducers: {
        ViewProduct: (state, action) => {
            state.id = action.payload.id;
            state.data = action.payload.data;
        }
    },
    extraReducers: (builder) => {
        builder.addMatcher(
            product.endpoints.getProductById.matchFulfilled,
            (state, action) => {
                const id = action.meta.arg.originalArgs.id;
                const data = action.payload ? action.payload[id] : null;
                state.id = id;
                state.data = data;
            }
        );
        builder.addMatcher(
            product.endpoints.getProductById.matchRejected,
            (state, action) => {
                state.id = null;
                state.data = null;
            }
        );
        builder.addMatcher(
            product.endpoints.getProductById.matchPending,
            (state, action) => {
                state.id = null;
                state.data = null;
            }
        )
    }
});

export const selectedProductReducers = selectedProduct.reducer;
export const selectedProductActions = selectedProduct.actions;
export default selectedProduct;