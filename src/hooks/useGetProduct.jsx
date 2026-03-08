import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router';
import { useGetProductByIdMutation } from '../state/server/product';

function useGetProduct({ id }) {
    
    const goto = useNavigate();
    const location = useLocation();

    const route_product = location.state || {};

    const [get_api_Product, api_productStatus] = useGetProductByIdMutation();

    const [product, setProduct] = useState({ product: { id: null, data: null }, status: { isSuccess: false, isLoading: false, isError: false, error:"" } });
    
    useEffect(() => {
        //*when user click on product, it saved in route state instead of request
        //*it again from server, so when open product page it load faster from route state
        //*but if user open product page through page URL (not through site or click on product),
        //*RTK query request the product from server
        //*and display it in product page
        if (((!route_product.id || !route_product.data) || (id != route_product.id)) && id) {
            get_api_Product({ id });
        } else if (!id) {
            goto("/notfound");
        }
    }, []);//*this happen (once)

    useEffect(() => {
        if (route_product.id && route_product.data) {
            setProduct({ product: { id: route_product.id, data: route_product.data }, status: { isSuccess: true, isLoading: false, isError: false, error:"" } });
        } else { 
            setProduct({ product: { id, data: api_productStatus?.data?.[id] }, status: api_productStatus });
        }
    },[route_product.id, route_product.data, api_productStatus.isSuccess]);

    return product;
}

export default useGetProduct