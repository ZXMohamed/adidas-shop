import { useDispatch } from "react-redux";
import { filterActions } from "../../../../state/client/filter";
import { useTranslation } from "react-i18next";
import MultiRangeSlider from "multi-range-slider-react";
import CurrencyIcon from "../../../atoms/currencyIcon";


const PriceFilter=({ from, to, min, max, currency })=> {

    const { t } = useTranslation();

    const dispatch = useDispatch();

    const handleInput = (e) => {
        dispatch(filterActions.SetPrice({ min: e.minValue, max: e.maxValue }));
    }

    return (
        <section>
            <label className="text-[14px] sm:text-[16px] lg:text-[20px]">{ t(`store.filter.price.title`) }</label>
            <br />
            <div className="App">
                <MultiRangeSlider
                    className="storePriceRange"
                    barInnerColor="var(--color-primary)"
                    barRightColor="var(--color-secondary)"
                    barLeftColor="var(--color-secondary)"
                    thumbLeftColor="var(--color-muted)"
                    thumbRightColor="var(--color-muted)"
                    canMinMaxValueSame={true}
                    label={ false }
                    labels={ false }
                    ruler={ false }
                    min={ min }
                    max={ max }
                    minValue={ from }
                    maxValue={ to }
                    step={ 1 }
                    onChange={ (e) => { handleInput(e); } }
                />
            </div>
            <div className="flex justify-between w-[100%] rtl:flex-row-reverse">
                <span className="max-sm:text-[12px]">{ from } <bdi><CurrencyIcon currency={ currency } /></bdi></span>
                <span className="max-sm:text-[12px]">{ to } <bdi><CurrencyIcon currency={ currency } /></bdi></span>
            </div>
        </section>
    )
}


export default PriceFilter