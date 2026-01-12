import { createSlice } from "@reduxjs/toolkit";


const selectedProduct = createSlice({
    name: "selectedProduct",
    initialState: {
        id: null,
        photos: null,
        data: null
    },
    reducers: {
        ViewProduct: (state, action) => {
            state.id = action.payload.id;
            state.data = action.payload.data;
            state.photos = action.payload.photos;
        }
    }
})

export const selectedProductReducers = selectedProduct.reducer;
export const selectedProductActions = selectedProduct.actions;
export default selectedProduct;