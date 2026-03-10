import React, { useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { orderActions } from '../state/client/order';

function useOrder() {
    const order = useSelector(state => state.order);
    
    const dispatch = useDispatch();
    
    const onChangeItemDetails = useCallback((id, price, stock, selectedAmount, selectedColor, selectedSize) => {
        if (stock > 0 && selectedAmount > 0 && selectedAmount <= stock && selectedColor && selectedSize) {
            dispatch(orderActions.add({ id, price, selectedAmount, selectedColor, selectedSize }));
        } else {
            dispatch(orderActions.remove({ id }));
        }
    }, [dispatch]);
    return {order, onChangeItemDetails,}
}

export default useOrder