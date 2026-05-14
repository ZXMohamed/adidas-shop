import { memo } from "react";
import { AlertCircle, ShoppingCart } from "lucide-react";
import { useAddToCartMutation, useIsInCartQuery, useRemoveFromCartMutation } from "../../../state/server/cart";
import { needAccountMessage } from "../../../msgs/account";
import { useTranslation } from "react-i18next";
import Spinner from "../spinner";
import { cn } from "../../../lib/utils";


const ProductCartButton = memo(({ id, user, size = "sm" }) => {

    const { t } = useTranslation();

    const { isSuccess: statusSuccess, isLoading: loadingStatus, isError: statusError, data: inCartStatus } = useIsInCartQuery({ id, user });
    const [addToCart, { isSuccess: addedToCart, isLoading: addingToCart, isError: cantAddToCart }] = useAddToCartMutation();
    const [removeFromCart, { isSuccess: removedFromCart, isLoading: removingFromCart, isError: cantRemoveFromCart }] = useRemoveFromCartMutation();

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
        <>
           {
                size === "sm" &&
                <>
                    { 
                        (loadingStatus || addingToCart || removingFromCart) &&
                        <div className="roundedSmallSquareButton animateFast">
                            <Spinner color="cart" />
                        </div>
                    }
                    {
                        (statusSuccess || addedToCart || removedFromCart) &&
                        (!loadingStatus && !addingToCart && !removingFromCart) &&
                        <button onClick={ toggleCart } className={ cn("roundedSmallSquareButton animateFast hover:text-cart", (inCartStatus ? "text-cart" :"text-primary-text")) } aria-label="cart">
                            {
                                <ShoppingCart size={ 25 } strokeWidth={ 3 } />
                            }
                        </button>
                    }
                    {
                        (statusError || cantAddToCart || cantRemoveFromCart) &&
                        <div className="roundedSmallSquareButton animateFast">
                            <AlertCircle className="text-primary-text"/>
                        </div>
                    }
                </>
            }
            {
                size === "lg" && 
                <>
                    {
                        (loadingStatus || addingToCart || removingFromCart) &&
                        <div className={ "roundedSquareButton" }>
                            <Spinner color="cart"/>
                        </div>
                    }
                    {
                        (statusSuccess || addedToCart || removedFromCart) &&
                        (!loadingStatus && !addingToCart && !removingFromCart) &&
                        <button onClick = { toggleCart } className = { cn("roundedSquareButton hover:text-cart ", (inCartStatus ? "text-cart" :"text-primary-text")) }  aria-label="cart">
                            <ShoppingCart  className="size-[18px] xs:size-[24px] sm:size-[28px]" strokeWidth={ 2 } />
                        </button>
                    }
                    { 
                        (statusError || cantAddToCart || cantRemoveFromCart) &&
                        <div className={ "roundedSquareButton" }>
                            <AlertCircle className="text-primary-text"/>
                        </div>
                    }
                </>
            }
        </>
    )
});

export default ProductCartButton
