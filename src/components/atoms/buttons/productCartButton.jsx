import { memo, useEffect } from "react";
import { ShoppingCart } from "lucide-react";
import { useAddToCartMutation, useLazyIsInCartQuery, useRemoveFromCartMutation } from "../../../state/server/cart";
import { Spinner } from "reactstrap";
import { needAccountMessage } from "../../../msgs/account";
import { useTranslation } from "react-i18next";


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
                    <button onClick={ toggleCart } className={ "cartbox " + (inCartStatus && "carted") }>
                        {
                            loadingStatus || addingToCart || removingFromCart ?
                                <Spinner color="secondary" size="sm">Loading...</Spinner>
                                :
                                <ShoppingCart size={ 25 } strokeWidth={ 3 } />
                        }
                        { (statusError || cantAddToCart || cantRemoveFromCart) && <>error</> }
                    </button>
            }
            {
                size === "lg" &&
                    <button onClick = { toggleCart } className = { "sidebutton cart " + (inCartStatus && "carted") } >
                        {
                            loadingStatus || addingToCart || removingFromCart ?
                                <Spinner color="secondary" size="sm">Loading...</Spinner>
                                :
                                <ShoppingCart size={ 28 } strokeWidth={ 2 } />
                        }
                        { (statusError || cantAddToCart || cantRemoveFromCart) && <>error</> }
                    </button>
            }
        </>
    )
});
//

export default ProductCartButton