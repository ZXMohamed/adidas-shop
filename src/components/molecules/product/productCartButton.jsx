import { memo, useEffect } from "react";
// import { useDispatch } from "react-redux";
import { ShoppingCart } from "lucide-react";
import { useAddToCartMutation, useLazyIsInCartQuery, useRemoveFromCartMutation } from "../../../state/server/cart";
import { Spinner } from "reactstrap";


const ProductCartButton = memo(({ id, user }) => {

    if (!id) return <></>;

    const [isInCart, { isSuccess: statusSuccess, isLoading: loadingStatus, isError: statusError, data: inCartStatus }] = useLazyIsInCartQuery();
    const [addToCart, { isSuccess: addedToCart, isLoading: addingToCart, isError: cantAddToCart }] = useAddToCartMutation();
    const [removeFromCart, { isSuccess: removedFromCart, isLoading: removingFromCart, isError: cantRemoveFromCart }] = useRemoveFromCartMutation();

    // const handle = useDispatch();

    useEffect(() => {
        if (user) {
            isInCart({ id, user });
        }
    }, [id, user])

    const togglecart = (e) => {
        e.stopPropagation();
        if (user) {
            if (inCartStatus) {
                removeFromCart({ id, user });
            } else {
                addToCart({ id, user });
            }
        } else {
            handle((dispatch) => {
                // dispatch({
                //     type: ToggleToast,
                //     payload: {
                //         value: true,
                //         text: "You Need to Login or Signup",
                //         title: "Account"
                //     }
                // })
            })
        }
    }

    return (
        <button onClick={ togglecart } className={ "cartbox " + (inCartStatus && "carted") }>
            {
                (loadingStatus || addingToCart || removingFromCart) ?
                    <Spinner color="secondary" size="sm">Loading...</Spinner>
                    :
                    <ShoppingCart size={ 25 } strokeWidth={ 3 } />
            }
            { (statusError || cantAddToCart || cantRemoveFromCart) && <>error</> }
        </button>
    )
});


export default ProductCartButton