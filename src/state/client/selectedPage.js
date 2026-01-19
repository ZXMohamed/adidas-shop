import { createSlice } from "@reduxjs/toolkit";


const selectedPage = createSlice({
    name: "selectedPage",
    initialState: {
        selected: 1, pages: {
            pageInx: 1,
            pagesList: [1],
            pagesListPointer: 1,
            limit:null
        }
    },
    reducers: {
        setSelectedPage: (state, action) => {
            state.selected = action.payload.selected ? action.payload.selected : state.selected;
            state.pages = action.payload.pages;
        }
    }
});

export const selectedPageReducers = selectedPage.reducer;
export const selectedPageActions = selectedPage.actions;
export default selectedPage;