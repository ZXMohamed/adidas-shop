import React from 'react'
import { useSelector } from 'react-redux';
import { convertCurrency } from '../features/currency/actions';

function useConvertCurrency() {
    const { rates, selected: selectedCurrency, status } = useSelector(state => state.currency);

    return {
        convertCurrency : (amount) => {
            return {
                amount: status.isSuccess ? convertCurrency(rates[selectedCurrency], amount) : null,
                currency: selectedCurrency
            }
        },
        currency: selectedCurrency,
        status
    };
}

export default useConvertCurrency