import { createSlice } from "@reduxjs/toolkit";


const product = createSlice({
    name: "product",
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

export const productReducers = product.reducer;
export const productActions = product.actions;
export default product;