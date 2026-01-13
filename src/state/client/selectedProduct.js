import { createSlice } from "@reduxjs/toolkit";


const selectedProduct = createSlice({
    name: "selectedProduct",
    initialState: {
        id: null,
        name:null,
        price:null,
        sumRate:null,
        nRate:null,
        photos: null
    },
    reducers: {
        ViewProduct: (state, action) => {
            state.id = action.payload.id;
            state.name = action.payload.name;
            state.price = action.payload.price;
            state.sumRate = action.payload.sumRate;
            state.nRate = action.payload.nRate;
            state.photos = action.payload.photos;
        }
    }
})

export const selectedProductReducers = selectedProduct.reducer;
export const selectedProductActions = selectedProduct.actions;
export default selectedProduct;