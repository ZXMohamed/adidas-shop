import { memo, useEffect, useState } from "react";
import { useLazyIsProductRatedQuery, useRateProductMutation, useRemoveProductRateMutation, useUpdateProductRateMutation } from "../../../state/server/product";
import { useTranslation } from "react-i18next";
import { needAccountMessage } from "../../../msgs/account";
import { Star, Eraser, CircleX } from "lucide-react";
import { Spinner } from "reactstrap";
import { useOutletContext } from "react-router";

const ProductRateButton = memo(({ id, user }) => {

    const { t } = useTranslation();

    const [isRated, { isError: rateError, isSuccess: rateSuccess, isLoading: rateLoading, data: rate }] = useLazyIsProductRatedQuery();
    const [setRate, { isError: cantRate, isLoading: rating, isSuccess: rated }] = useRateProductMutation();
    const [updateRate, { isError: cantUpdateRate, isLoading: updating, isSuccess: updated }] = useUpdateProductRateMutation();
    const [removeRate, { isSuccess: removed, isLoading: removing, isError: cantRemove }] = useRemoveProductRateMutation();

    const { product: { rateValue: { getRateValue } } } = useOutletContext();

    const [openRate, setOpenRate] = useState(false);

    useEffect(() => {
        // if (user) {
            isRated({ id, user });
        // }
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

    const rateProduct = (e) => {console.log(e.target.getAttribute("value"));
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
        <div className={ "sidebutton " + (openRate && "openrate") } onClick={ !openRate ? open : (e) => rateProduct(e) }>{/*//$when select remove color */ }
            {
                ((rateLoading || rating || updating || removing) && openRate) && <Spinner color="warning" size="sm">Loading...</Spinner>
            }
            {
                rateLoading && !openRate ?
                    <Spinner color="warning" size="sm">Loading...</Spinner>
                    :
                    <span key={5} value={5} className={ "rate " + (((rate && !openRate) || (rate === 5 && openRate)) && "rated") }><Star value={5} size={ 28 } strokeWidth={ 2 } /></span>
            }
            <span key={4} value={4} className={ "rate " + ((rate >= 4) && "rated") } style={ { display: openRate ? "inline" : "none" } }><Star value={4} size={ 28 } strokeWidth={ 2 } /></span>
            <span key={3} value={3} className={ "rate " + ((rate >= 3) && "rated") } style={ { display: openRate ? "inline" : "none" } }><Star value={3} size={28} strokeWidth={2}/></span>
            <span key={2} value={2} className={ "rate " + ((rate >= 2) && "rated") } style={ { display: openRate ? "inline" : "none" } }><Star value={2} size={28} strokeWidth={2}/></span>
            <span key={1} value={1} className={ "rate " + ((rate >= 1) && "rated") } style={ { display: openRate ? "inline" : "none" } }><Star value={1} size={28} strokeWidth={2}/></span>
            <span key={0} className="delrate" onClick={ removeRateProduct } style={ { display: openRate ? "inline" : "none" } }><Eraser strokeWidth={2}/></span>
            <span key={-1} className="closerate" onClick={ close } style={ { display: openRate ? "inline" : "none" } }><CircleX strokeWidth={ 2 } /></span>
        </div>
    )
});


export default ProductRateButton;