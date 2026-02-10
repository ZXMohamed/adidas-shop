import { memo, useEffect} from "react";
import { Heart } from "lucide-react";
import { useLazyIsProductLovedQuery, useLoveProductMutation, useRemoveProductLoveMutation } from "../../../state/server/product";
// import { Spinner } from "reactstrap";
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
                    <button onClick={ toggleLove } className={ "lovebox " + (loveStatus && "text-loved") } >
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
                    <button onClick={ toggleLove } className={ "outline-none border-none overflow-hidden rounded-[24px] w-[45px] xs:w-[55px] py-[15px] sm:w-[60px] sm:py-[15px]  px-[12.453px] flex items-center justify-center bg-muted dark:bg-transparent dark:shadow-[5px_5px_20px_#292e3600,_inset_1px_1px_10px_#99afcc55] cursor-pointer  hover:text-loved " + (loveStatus ? "text-loved" : "text-primary-text") }>
                        {
                            wait || loving || removingLove ?
                                <Spinner color="loved"/>
                                :
                                <Heart  className="size-[18px] xs:size-[24px] sm:size-[28px]" strokeWidth={ 2 } />
                        }
                        { (cantKnow || brothers || cantForget) && <>error</> }
                    </button >
            }
        </>
    )
});
//
export default ProductLoveButton;