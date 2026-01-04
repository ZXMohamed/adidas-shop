import { createSlice } from "@reduxjs/toolkit";


const store = createSlice({
    name: "store",
    initialState: {
        items: {},
        firstPos: "",
        lastPos: "",
        nextPos: "",
        prevPos: "",
        pos: "",
        quantity: 15
    },
    reducers: {
        NavNext: (state, action) => {
            state.items = action.payload.items;
            state.pos = state.nextPos;
            state.prevPos = state.nextPos;
            state.nextPos = Object.keys(action.payload.items).at(0);
        },
        NavPrev: (state, action) => {
            state.items = action.payload.items;
            state.pos = state.prevPos;
            state.nextPos = state.prevPos;
            state.prevPos = Object.keys(action.payload.items).at(-1);
        },
        SetupStore: (state, action) => {
            state.items = {};
            state.lastPos = action.payload.lastPos;
            state.firstPos = action.payload.firstPos;
            state.pos = state.lastPos;
            state.prevPos = state.lastPos;
            state.nextPos = state.lastPos;
        }
    }
});

export const storeReducers = store.reducer;
export const storeActions = store.actions;
export default store;