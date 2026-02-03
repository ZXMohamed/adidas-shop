import { memo, useEffect} from "react";
import { Heart } from "lucide-react";
import { useLazyIsProductLovedQuery, useLoveProductMutation, useRemoveProductLoveMutation } from "../../../state/server/product";
import { useTranslation } from "react-i18next";
import { needAccountMessage } from "../../../msgs/account";
import { useOutletContext } from "react-router";
import Spinner from "../spinner";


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
                    <button onClick={ toggleLove } className={ "bg-primary-opacity hover:text-loved rounded-2xl w-full h-[50px] flex items-center justify-center p-2 shadow-[5px_5px_10px_rgba(0,0,0,0.24)] animateFast cursor-pointer " + (loveStatus? "text-loved" : "text-primary-text") } >
                        {
                            wait || loving || removingLove ?
                                <Spinner color="loved"/>
                                :
                                <Heart size={ 25 } strokeWidth={ 3 } />
                        }
                        { (cantKnow || brothers || cantForget) && <>error</> }
                    </button>
            }
            {
                size === "lg" &&
                    <button onClick={ toggleLove } className={ "outline-none border-none overflow-hidden bg-secondary rounded-[24px] w-[60px] p-[12.453px] mb-[12.453px] flex justify-center items-center text-primary-text shadow-[5px_5px_10px_#292e36d8, inset_5px_5px_10px_#99afcc75] cursor-pointer hover:text-loved " + (loveStatus? "text-loved" : "text-primary-text") }>
                        {
                            wait || loving || removingLove ?
                                <Spinner color="loved"/>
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