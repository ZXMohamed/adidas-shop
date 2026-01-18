import { memo, useEffect} from "react";
import { Heart } from "lucide-react";
import { useLazyIsProductLovedQuery, useLoveProductMutation, useRemoveProductLoveMutation } from "../../../state/server/product";
import { Spinner } from "reactstrap";
import { useTranslation } from "react-i18next";
import { needAccountMessage } from "../../../msgs/account";
import { useOutletContext } from "react-router";


const ProductLoveButton = memo(({ id, user, size = "sm" }) => {
    
    if (!id) return <></>;

    const { t } = useTranslation();

    const [isLoved, { data: loveStatus, isLoading: wait, isError: cantKnow, isSuccess: us }] = useLazyIsProductLovedQuery();
    const [love, { isLoading: loving, isSuccess: loved, isError: brothers }] = useLoveProductMutation();
    const [removeLove, { isLoading: removingLove, isError: cantForget, isSuccess: loveRemoved }] = useRemoveProductLoveMutation();

    const pageData = useOutletContext();

    useEffect(() => {
        // if (user) {
            isLoved({ id, user });
        // }
    }, [id, user])

    useEffect(() => {
        if (loved || loveRemoved) {
            //*update love count in product details
            pageData && pageData.product.loveCount.getLoveCount({ id });
        }
    }, [loved, loveRemoved]);
    
    const toggleLove = (e) => {
        e.stopPropagation();
        if (user) {
            if (loveStatus) {
                removeLove({ id, user });
            } else {
                love({ id, user });
            }
        } else {
            needAccountMessage(t);
        }
    }
    
    return (
        <>        
            {
                size === "sm" &&
                    <button onClick={ toggleLove } className={ "lovebox " + (loveStatus && "loved") } >
                        {
                            wait || loving || removingLove ?
                                <Spinner color="danger" size="sm">Loading...</Spinner>
                                :
                                <Heart size={ 25 } strokeWidth={ 3 } />
                        }
                        { (cantKnow || brothers || cantForget) && <>error</> }
                    </button>
            }
            {
                size === "lg" &&
                    <button onClick={ toggleLove } className={ "sidebutton love " + (loveStatus && "loved") }>
                        {
                            wait || loving || removingLove ?
                                <Spinner color="danger" size="sm">Loading...</Spinner>
                                :
                                <Heart size={ 28 } strokeWidth={ 2 } />
                        }
                        { (cantKnow || brothers || cantForget) && <>error</> }
                    </button >
            }
        </>
    )
});
//
export default ProductLoveButton;