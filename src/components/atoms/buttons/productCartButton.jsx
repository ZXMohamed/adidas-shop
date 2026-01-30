import { memo, useEffect } from "react";
import { ShoppingCart } from "lucide-react";
import { useAddToCartMutation, useLazyIsInCartQuery, useRemoveFromCartMutation } from "../../../state/server/cart";
import { needAccountMessage } from "../../../msgs/account";
import { useTranslation } from "react-i18next";
import Spinner from "../spinner";


const ProductCartButton = memo(({ id, user }) => {

    if (!id) return <></>;

    const { t } = useTranslation();

    const [isInCart, { isSuccess: statusSuccess, isLoading: loadingStatus, isError: statusError, data: inCartStatus }] = useLazyIsInCartQuery();
    const [addToCart, { isSuccess: addedToCart, isLoading: addingToCart, isError: cantAddToCart }] = useAddToCartMutation();
    const [removeFromCart, { isSuccess: removedFromCart, isLoading: removingFromCart, isError: cantRemoveFromCart }] = useRemoveFromCartMutation();

    useEffect(() => {
        // if (user) {
            isInCart({ id, user });
        // }
    }, [id, user])

    const toggleCart = (e) => {
        e.stopPropagation();
        if (user) {
            if (inCartStatus) {
                removeFromCart({ id, user });
            } else {
                addToCart({ id, user });
            }
        } else {
            needAccountMessage(t);
        }
    }

    return (
        <button onClick={ toggleCart } className={ "bg-primary-opacity hover:text-cart rounded-2xl w-full h-[50px] flex items-center justify-center p-2 shadow-[5px_5px_10px_rgba(0,0,0,0.24)] animateFast cursor-pointer " + (inCartStatus? "text-cart" : "text-primary-text") }>
            {
                loadingStatus || addingToCart || removingFromCart ?
                    <Spinner color="cart"/>
                    :
                    <ShoppingCart size={ 25 } strokeWidth={ 3 } />
            }
            { (statusError || cantAddToCart || cantRemoveFromCart) && <>error</> }
        </button>
    )
});


export default ProductCartButton