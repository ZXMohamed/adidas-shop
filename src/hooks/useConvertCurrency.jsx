import React from 'react'
import { useSelector } from 'react-redux';
import { convertCurrency } from '../features/currency/actions';

function useConvertCurrency() {
    const { rates, selected: selectedCurrency, status: { isSuccess } } = useSelector(state => state.currency);

    return (amount) => {
        return {
            amount: isSuccess ? convertCurrency(rates[selectedCurrency], amount) : null,
            currency: selectedCurrency
        }
    };
}

export default useConvertCurrency