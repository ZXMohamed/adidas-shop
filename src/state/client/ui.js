import { createSlice } from "@reduxjs/toolkit";


const ui = createSlice({
    name: "ui",
    initialState: {
        showLoginForm: false,
        // savesPage: false,
        // savesPageType: "loved",
        // waitPage: false,
        filterMenu: true
    },
    reducers: {
        showLoginForm: (state, action) => {
            state.showLoginForm = action.payload.value;
        },
        // ToggleSavesPage: (state, action) => { 
        //     state.savesPage = action.payload.value;
        //     state.savesPageType = action.payload.type;
        // },
        // ToggleWaitPage: (state, action) => { 
        //     state.waitPage = action.payload.value;
        // },
        ToggleFilterMenu: (state, action) => { 
            state.filterMenu = action.payload.value;
        }
    }
});


export const uiReducers = ui.reducer;
export const uiActions = ui.actions;
export default ui;