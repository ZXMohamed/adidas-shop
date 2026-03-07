import { memo, useState } from "react";
import { useIsProductRatedQuery, useRateProductMutation, useRemoveProductRateMutation, useUpdateProductRateMutation } from "../../../state/server/product";
import { useTranslation } from "react-i18next";
import { needAccountMessage } from "../../../msgs/account";
import { Star, Eraser, CircleX, AlertCircle } from "lucide-react";
import Spinner from "../spinner";
import { cn } from "../../../lib/utils";


const ProductRateButton = memo(({ id, user }) => {

    if (!id) return <></>;

    const { t } = useTranslation();

    const { isError: rateError, isSuccess: rateSuccess, isLoading: rateLoading, data: rate } = useIsProductRatedQuery({ id, user });
    const [setRate, { isError: cantRate, isLoading: rating, isSuccess: rated }] = useRateProductMutation();
    const [updateRate, { isError: cantUpdateRate, isLoading: updating, isSuccess: updated }] = useUpdateProductRateMutation();
    const [removeRate, { isSuccess: removed, isLoading: removing, isError: cantRemove }] = useRemoveProductRateMutation();

    const [openRate, setOpenRate] = useState(false);

    const open = (e) => {
        e.stopPropagation()
        setOpenRate(true);
    }
    const close = (e) => {
        e.stopPropagation()
        setOpenRate(false);
    }

    const rateProduct = (e) => {
        if (user) {
            const value = parseInt(e.target.getAttribute("value"));
            if (!isNaN(value)) {
                if (!rate) {
                    setRate({ id, user, rate: value });
                } else {
                    updateRate({ id, user, last: rate, rate: value });
                }
            }
        } else {
            needAccountMessage(t);
        }
    }
    const removeRateProduct = (e) => {
        e.stopPropagation()
        if (user) {
            removeRate({ id, user, last: rate });
        } else {
            needAccountMessage(t);
        }
    }

    return (
        <>
            {
                (rateSuccess || rated || updated || removed) &&
                <div className={ "gap-x-2 outline-none border-none overflow-hidden rounded-[24px] py-[15px] sm:py-[15px] px-[12.453px] flex items-center justify-center text-primary-text dark:shadow-[5px_5px_20px_#292e3600,_inset_1px_1px_10px_#99afcc55] bg-muted " + (openRate ? "w-[200px] xs:w-[280px] justify-center rounded-[30px] openRate" : "w-[45px] xs:w-[55px] py-[15px] sm:w-[60px] dark:bg-transparent ") } onClick={ !openRate ? open : (e) => rateProduct(e) }>{/*//$when select remove color */ }
                    {
                        ((rateLoading || rating || updating || removing) && openRate) && <Spinner color="rate" />
                    }
                    {
                        rateLoading && !openRate ?
                            <Spinner color="rate" />
                            :
                            <span key={ 5 } value={ 5 } className={cn("hover:text-rate cursor-pointer ", (((rate && !openRate) || (rate === 5 && openRate)) && "text-rate")) }><Star value={ 5 } className="size-[18px] xs:size-[24px] sm:size-[28px]" strokeWidth={ 2 } /></span>
                    }
                    { Array.from({ length: 4 }).map((_,inx) => <span key={ inx } value={ 4-inx } className={cn("hover:text-rate cursor-pointer ", ((rate >= 4-inx) && "text-rate")) } style={ { display: openRate ? "inline" : "none" } }><Star value={ 4-inx } className="size-[18px] xs:size-[24px] sm:size-[28px]" strokeWidth={ 2 } /></span>) }
                    <span key={ 0 } className="hover:text-error delRate" onClick={ removeRateProduct } style={ { display: openRate ? "inline" : "none" } }><Eraser className="size-[18px] xs:size-[24px] sm:size-[28px]" strokeWidth={ 2 } /></span>
                    <span key={ -1 } className="hover:text-error closeRate" onClick={ close } style={ { display: openRate ? "inline" : "none" } }><CircleX className="size-[18px] xs:size-[24px] sm:size-[28px]" strokeWidth={ 2 } /></span>
                </div>
            }
            { 
                (rateError || cantRate || cantUpdateRate || cantRemove) &&
                <div className="roundedSquareButton">
                    <AlertCircle className="text-primary-text"/>
                </div>
            }
        </>
    )
});


export default ProductRateButton;