import { memo, useEffect } from "react";
import { ShoppingCart } from "lucide-react";
import { useAddToCartMutation, useLazyIsInCartQuery, useRemoveFromCartMutation } from "../../../state/server/cart";
// import { Spinner } from "reactstrap";
import { needAccountMessage } from "../../../msgs/account";
import { useTranslation } from "react-i18next";
import Spinner from "../spinner";


const ProductCartButton = memo(({ id, user, size = "sm" }) => {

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
        <>
            {
                size === "sm" &&
                    <button onClick={ toggleCart } className={ "cartbox " + (inCartStatus ? "text-cart" :"text-primary-text") }>
                        {
                            loadingStatus || addingToCart || removingFromCart ?
                                <Spinner color="secondary"/>
                                :
                                <ShoppingCart size={ 25 } strokeWidth={ 3 } />
                        }
                        { (statusError || cantAddToCart || cantRemoveFromCart) && <>error</> }
                    </button>
            }
            {
                size === "lg" &&
                    <button onClick = { toggleCart } className = { "outline-none border-none overflow-hidden rounded-[24px] w-[45px] xs:w-[55px] py-[15px] sm:w-[60px] sm:py-[15px]  px-[12.453px] flex items-center justify-center bg-muted dark:bg-transparent dark:shadow-[5px_5px_20px_#292e3600,_inset_1px_1px_10px_#99afcc55] cursor-pointer  hover:text-cart " + (inCartStatus ? "text-cart" :"text-primary-text") } >
                        {
                            loadingStatus || addingToCart || removingFromCart ?
                                <Spinner color="secondary"/>
                                :
                                <ShoppingCart  className="size-[18px] xs:size-[24px] sm:size-[28px]" strokeWidth={ 2 } />
                        }
                        { (statusError || cantAddToCart || cantRemoveFromCart) && <>error</> }
                    </button>
            }
        </>
    )
});
//

export default ProductCartButton