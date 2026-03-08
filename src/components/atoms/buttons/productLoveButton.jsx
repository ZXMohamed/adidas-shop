import { memo, useEffect} from "react";
import { AlertCircle, Heart } from "lucide-react";
import { useIsProductLovedQuery, useLoveProductMutation, useRemoveProductLoveMutation } from "../../../state/server/product";
import { useTranslation } from "react-i18next";
import { needAccountMessage } from "../../../msgs/account";
import { useOutletContext } from "react-router";
import Spinner from "../spinner";
import { cn } from "../../../lib/utils";


const ProductLoveButton = memo(({ id, user, size = "sm" }) => {

    if (!id) return <></>;

    const { t } = useTranslation();

    const { data: loveStatus, isLoading: loadingStatus, isError: errorStatus, isSuccess: statusSuccess } = useIsProductLovedQuery({ id, user });
    const [love, { isLoading: loving, isSuccess: loved, isError: cantLove }] = useLoveProductMutation();
    const [removeLove, { isLoading: removingLove, isError: cantForget, isSuccess: loveRemoved }] = useRemoveProductLoveMutation();

    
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
                <>
                    { 
                        (loadingStatus || loving || removingLove) &&
                        <div className="roundedSmallSquareButton animateFast">
                            <Spinner color="loved" />
                        </div>
                    }
                    {
                        (statusSuccess || loved || loveRemoved) &&
                        (!loadingStatus && !loving && !removingLove) &&
                        <button onClick={ toggleLove } className={ cn("roundedSmallSquareButton animateFast hover:text-loved", (loveStatus? "text-loved":"text-primary-text")) } >
                            <Heart size={ 25 } strokeWidth={ 3 } />
                        </button>
                    }
                    { 
                        (errorStatus || cantLove || cantForget) &&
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
                        (loadingStatus || loving || removingLove) &&
                        <div className={ "roundedSquareButton"}>
                           <Spinner color="loved" />
                        </div>
                    }
                    {
                        (statusSuccess || loved || loveRemoved) &&
                        (!loadingStatus && !loving && !removingLove) &&
                        <button onClick={ toggleLove } className={ cn("roundedSquareButton cursor-pointer  hover:text-loved ", (loveStatus ? "text-loved" : "text-primary-text")) }>
                            <Heart className="size-[18px] xs:size-[24px] sm:size-[28px]" strokeWidth={ 2 } />
                        </button>
                    }
                    { 
                        (errorStatus || cantLove || cantForget) &&
                        <div className="roundedSquareButton text-destructive">
                            <AlertCircle className="text-primary-text"/>
                        </div>
                    }
                </>
            }
        </>
    )
});

export default ProductLoveButton;