import { createSlice } from "@reduxjs/toolkit";


const filter = createSlice({
    name: "filter",
    initialState: {
        gender: { men: true, women: true },
        size: { value: 30, allSize: true },
        price: { min: 0, max: 500 },
        colors: {
            red: true,
            white: true,
            blue: true,
            green: true,
            violet: true,
            black: true,
            yellow: true,
            blueViolet: true,
            brown: true,
            orangered: true
        }
    },
    reducers: {
        SetGender: (state, action) => {
            state.gender = action.payload;
        },
        SetSize: (state, action) => {
            state.size = action.payload;
            state.size.allSize = false;
        },
        SetPrice: (state, action) => {
            state.price = action.payload;
        },
        SetColors: (state, action) => {
            state.colors[action.payload.color] = action.payload.value;
            state.colors = { ...state.colors };
        },
        ResetFilter: () => ({
            gender: { men: true, women: true },
            size: { value: 30, allSize: true },
            price: { min: 0, max: 500 },
            colors: {
                red: true,
                white: true,
                blue: true,
                green: true,
                violet: true,
                black: true,
                yellow: true,
                blueViolet: true,
                brown: true,
                orangered: true
            }
        })
    }
});

export const filterReducers = filter.reducer;
export const filterActions = filter.actions;
export default filter;