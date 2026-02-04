import { useDispatch, useSelector } from "react-redux";
import { memo, useState } from "react";
import { buttons } from "../../atoms/buttons/navButtons/buttons";
import NavButtons from "../../atoms/buttons/navButtons/navButtons";
import { filterActions } from "../../../state/client/filter";
import { convertCurrency } from "../../../features/currency/actions";
import CurrencyIcon from "../../atoms/currencyIcon";
import { useTranslation } from "react-i18next";
import Button from "../../atoms/buttons/button";
import { SlidersHorizontal, X } from "lucide-react";
import filterOptions from "../../../data/filter.json";
import CategoryFilter from "./options/category";
import SizeFilter from "./options/size";
import PriceFilter from "./options/price";
import ColorFilter from "./options/colors";

function Filter() {
    
    const { t } = useTranslation();

    const [openFilter, setOpenFilter] = useState(true);
    
    const filter = useSelector(state => state.filter);
    const ui = useSelector(state => state.ui);
    const dispatch = useDispatch();

    const { selected, rates } = useSelector((state) => state.currency);

    return (
        <>
            <Button className={"max-lg:absolute max-sm:top-[10px] max-lg:top-[20px] z-[1100] mx-0 sm:mx-5 p-2! cursor-pointer w-fit h-fit bg-primary rounded-2xl " + (openFilter?"order-2":"order-1")} onClick={ () => setOpenFilter(!openFilter) }>
                { openFilter ? <X  className="size-[20px] sm:size-[30px]"/> : <SlidersHorizontal className="size-[20px] sm:size-[30px]"/> }
            </Button>
            <aside className={"max-lg:absolute z-[1000] max-lg:h-full max-lg:bg-bg max-sm:pt-15 max-lg:pt-25 text-primary-text flex flex-col relative top-0 animateSlow order-1 pl-4 pr-4 " + (openFilter?"translate-x-0 visible opacity-100 order-1":"ltr:translate-x-[-300%] rtl:translate-x-[300%] invisible opacity-0 order-2")} style={ { display: ui.filterMenu ? "block":"none"} }>
                <section className={ "sticky top-[60px] flex flex-col gap-y-5 sm:gap-y-10 lg:gap-y-15 animateSlow max-md:overflow-scroll max-md:h-screen " + (openFilter?"max-lg:w-full w-[240px] 2xl:w-[320px] pb-[80px] px-[20px] ":"w-0 h-0 px-0 mx-0")}>
                    <CategoryFilter choice={filter.category} />
                    <SizeFilter init={ filter.size.value } min={ filterOptions.size.min } max={ filterOptions.size.max } />
                    <PriceFilter from={ filter.price.min } to={ filter.price.max } min={ filterOptions.price.min } max={ convertCurrency(rates[selected], filterOptions.price.max) } currencyIcon={ <CurrencyIcon currency={ selected } /> } />
                    <ColorFilter colors={ filter.colors  } />
                    <section className="resetfilter">
                        <Button className={"w-[100%] text-[14px] sm:text-[16px] lg:text-[20px]"} onClick={ () => { dispatch(filterActions.ResetFilter()) } } >{ t(`store.filter.reset.title`) }</Button>
                    </section>
                    <section className="flex justify-center w-full">
                        <NavButtons variant={ "small" } buttons={ [ buttons.mode, buttons.love, buttons.cart, buttons.chat ] } />
                    </section>
                </section>
            </aside>
        </>
    )
}

export default memo(Filter);