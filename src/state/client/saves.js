import { createSlice } from "@reduxjs/toolkit";


const saves = createSlice({
    name: "saves",
    initialState: {
        items: {},
        firstPos: "",
        lastPos: "",
        nextPos: "",
        prevPos: "",
        pos: "",
        quantity: 9
    },
    reducers: {
        SavesNext: (state, action) => {
            state.items = { ...Object.assign(action.payload.items, state.items) };
            state.pos = state.nextPos;
            state.prevPos = state.nextPos;
            state.nextPos = Object.keys(action.payload.items).at(0);
        },
        SetupSaves: (state, action) => {
            state.items = {};
            state.lastPos = action.payload.lastPos;
            state.firstPos = action.payload.firstPos;
            state.pos = state.lastPos;
            state.prevPos = state.lastPos;
            state.nextPos = state.lastPos;
        },
        EmptySaves: () => ({
            items: {},
            firstPos: "",
            lastPos: "",
            nextPos: "",
            prevPos: "",
            pos: "",
            quantity: 9
        })
    }
});

export const savesReducers = saves.reducer;
export const savesActions = saves.actions;
export default saves;