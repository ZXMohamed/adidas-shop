import { createSlice } from "@reduxjs/toolkit";
import currencyInfo from "../server/currencyInfo";


const currency = createSlice({
    name: "currency",
    initialState: {
        status: {
            isLoading: false,
            isError: false,
            isSuccess: false
        },
        selected: import.meta.env.VITE_CURRENCY,
        info: {},
        rates: {}
    },
    reducers: {
        SetCurrency: (state, action) => {
            state.selected = action.payload.currency;
        }
    },
    extraReducers: (builder) => {
        builder.addMatcher(
            currencyInfo.endpoints.getCurrencyRates.matchFulfilled,
            (state, action) => {
                console.log(action.payload);
                state.status.isLoading = false;
                state.status.isSuccess = true;
                state.status.isError = false;
                state.rates = action.payload.rates;
                const payload_temp = { ...action.payload };
                delete payload_temp.rates;
                state.info = payload_temp;
            }
        );
        builder.addMatcher(
            currencyInfo.endpoints.getCurrencyRates.matchRejected,
            (state, action) => {
                state.status.isLoading = false;
                state.status.isSuccess = false;
                state.status.isError = true;
            }
        );
        builder.addMatcher(
            currencyInfo.endpoints.getCurrencyRates.matchPending,
            (state, action) => {
                state.status.isLoading = true;
                state.status.isSuccess = false;
                state.status.isError = false;
            }
        )
    }
});

export const currencyReducers = currency.reducer;
export const currencyActions = currency.actions;
export default currency;