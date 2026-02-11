import { memo, useEffect, useState } from "react";
import { useLazyIsProductRatedQuery, useRateProductMutation, useRemoveProductRateMutation, useUpdateProductRateMutation } from "../../../state/server/product";
import { useTranslation } from "react-i18next";
import { needAccountMessage } from "../../../msgs/account";
import { Star, Eraser, CircleX } from "lucide-react";
// import { Spinner } from "reactstrap";
import { useOutletContext } from "react-router";
import Spinner from "../spinner";

const ProductRateButton = memo(({ id, user }) => {

    const { t } = useTranslation();

    const [isRated, { isError: rateError, isSuccess: rateSuccess, isLoading: rateLoading, data: rate }] = useLazyIsProductRatedQuery();
    const [setRate, { isError: cantRate, isLoading: rating, isSuccess: rated }] = useRateProductMutation();
    const [updateRate, { isError: cantUpdateRate, isLoading: updating, isSuccess: updated }] = useUpdateProductRateMutation();
    const [removeRate, { isSuccess: removed, isLoading: removing, isError: cantRemove }] = useRemoveProductRateMutation();

    const { product: { rateValue: { getRateValue } } } = useOutletContext();

    const [openRate, setOpenRate] = useState(false);

    useEffect(() => {
        isRated({ id, user });
    }, [id, user]);

    const open = (e) => {
        e.stopPropagation()
        setOpenRate(true);
    }
    const close = (e) => {
        e.stopPropagation()
        setOpenRate(false);
    }

    useEffect(() => {
        if (rated || updated || removed) {
            //*update rate in product details
            getRateValue({ id });
        }
    }, [rated, updated, removed]);

    const rateProduct = (e) => {
        console.log(e.target.getAttribute("value"));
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
        (rateSuccess || rateLoading) &&
        <div className={ "gap-x-2 outline-none border-none overflow-hidden rounded-[24px] py-[15px] sm:py-[15px] px-[12.453px] flex items-center justify-center text-primary-text dark:shadow-[5px_5px_20px_#292e3600,_inset_1px_1px_10px_#99afcc55] cursor-pointer bg-muted " + (openRate ? "w-[200px] xs:w-[280px] justify-center rounded-[30px] openRate" : "w-[45px] xs:w-[55px] py-[15px] sm:w-[60px] dark:bg-transparent ") } onClick={ !openRate ? open : (e) => rateProduct(e) }>{/*//$when select remove color */ }
            {
                ((rateLoading || rating || updating || removing) && openRate) && <Spinner color="rate" />
            }
            {
                rateLoading && !openRate ?
                    <Spinner color="rate" />
                    :
                    <span key={ 5 } value={ 5 } className={ "hover:text-rate " + (((rate && !openRate) || (rate === 5 && openRate)) && "text-rate") }><Star value={ 5 } className="size-[18px] xs:size-[24px] sm:size-[28px]" strokeWidth={ 2 } /></span>
            }
            <span key={ 4 } value={ 4 } className={ "hover:text-rate " + ((rate >= 4) && "text-rate") } style={ { display: openRate ? "inline" : "none" } }><Star value={ 4 } className="size-[18px] xs:size-[24px] sm:size-[28px]" strokeWidth={ 2 } /></span>
            <span key={ 3 } value={ 3 } className={ "hover:text-rate " + ((rate >= 3) && "text-rate") } style={ { display: openRate ? "inline" : "none" } }><Star value={ 3 } className="size-[18px] xs:size-[24px] sm:size-[28px]" strokeWidth={ 2 } /></span>
            <span key={ 2 } value={ 2 } className={ "hover:text-rate " + ((rate >= 2) && "text-rate") } style={ { display: openRate ? "inline" : "none" } }><Star value={ 2 } className="size-[18px] xs:size-[24px] sm:size-[28px]" strokeWidth={ 2 } /></span>
            <span key={ 1 } value={ 1 } className={ "hover:text-rate " + ((rate >= 1) && "text-rate") } style={ { display: openRate ? "inline" : "none" } }><Star value={ 1 } className="size-[18px] xs:size-[24px] sm:size-[28px]" strokeWidth={ 2 } /></span>
            <span key={ 0 } className="hover:text-error delRate" onClick={ removeRateProduct } style={ { display: openRate ? "inline" : "none" } }><Eraser className="size-[18px] xs:size-[24px] sm:size-[28px]" strokeWidth={ 2 } /></span>
            <span key={ -1 } className="hover:text-error closeRate" onClick={ close } style={ { display: openRate ? "inline" : "none" } }><CircleX className="size-[18px] xs:size-[24px] sm:size-[28px]" strokeWidth={ 2 } /></span>
        </div>
    )
});


export default ProductRateButton;