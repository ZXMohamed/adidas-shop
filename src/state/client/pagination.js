import { createSlice } from "@reduxjs/toolkit";
import product from "../server/product";


const storePagination = createSlice({
    name: "storePagination",
    initialState: {
        selected: 0,
        pos: 1
    },
    reducers: {
        setStorePagination: (state, action) => {
            const newSelected = action.payload.selected;
            const newPos = action.payload.pos;
            if ((newSelected != state.selected && newSelected >= 0) || (newPos != state.pos && newPos >= 1)) {      
                state.selected = newSelected;
                state.pos = newPos;
            }
        }
    },
    extraReducers: (builder) => {
        //*when get next page update state => (selected page) to new page
        //*to prevent unnecessary renders and provide (single source of truth)
        builder.addMatcher(
            product.endpoints.getNextProducts.matchFulfilled,
            (state, action) => {

                const pages = action.payload.pages;
                
                if (pages[pages.length - 1]) {

                    const lastPage = action.payload.pages.length - 1;

                    const numOfIndex = Math.ceil((lastPage + 1) / 4);
                    const lastCalculatedPageOfLastIndex = numOfIndex * 4;
                    const lastPos = (lastCalculatedPageOfLastIndex - 4) + 1; 

                    state.selected = lastPage ;
                    state.pos = lastPos ;
                
                }
            }
        );
    },
});

export const storePaginationReducers = storePagination.reducer;
export const storePaginationActions = storePagination.actions;
export default storePagination;