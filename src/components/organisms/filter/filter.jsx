import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { buttons } from "../../atoms/buttons/navButtons/buttons";
import NavButtons from "../../atoms/buttons/navButtons/navButtons";
import { filterActions } from "../../../state/client/filter";
import { useTranslation } from "react-i18next";
import Button from "../../atoms/buttons/button";
import { SlidersHorizontal, X } from "lucide-react";
import filterOptions from "../../../data/filter.json";
import CategoryFilter from "./options/category";
import SizeFilter from "./options/size";
import PriceFilter from "./options/price";
import ColorFilter from "./options/colors";
import { cn } from "../../../lib/utils";
import useConvertCurrency from "../../../hooks/useConvertCurrency";

function Filter() {
    
    const { t } = useTranslation();

    const [openFilter, setOpenFilter] = useState(true);
    
    const filter = useSelector(state => state.filter);
    const dispatch = useDispatch();

    const { currency, convertCurrency } = useConvertCurrency();

    return (
        <>
            <Button  onClick={ () => setOpenFilter(!openFilter) } className={cn("max-lg:absolute max-sm:top-[10px] max-lg:top-[20px] z-[1100] mx-0 sm:mx-5 p-2! cursor-pointer w-fit h-fit bg-primary rounded-2xl ", (openFilter?"order-2":"order-1"))}>
                { openFilter ? <X  className="size-[20px] sm:size-[30px]"/> : <SlidersHorizontal className="size-[20px] sm:size-[30px]"/> }
            </Button>
            <aside className={cn("max-lg:absolute z-[1000] max-lg:h-full max-lg:bg-bg max-sm:pt-15 max-lg:pt-25 text-primary-text flex flex-col relative top-0 animateSlow order-1 pl-4 pr-4 ", (openFilter?"translate-x-0 visible opacity-100 order-1":"ltr:translate-x-[-300%] rtl:translate-x-[300%] invisible opacity-0 order-2"))}>
                <section className={ cn("sticky top-[60px] flex flex-col gap-y-5 sm:gap-y-10 lg:gap-y-15 animateSlow max-md:overflow-scroll max-md:h-screen ", (openFilter?"max-lg:w-full w-[240px] 2xl:w-[320px] pb-[80px] px-[20px] ":"w-0 h-0 px-0 mx-0"))}>
                    <CategoryFilter choice={filter.category} />
                    <SizeFilter init={ filter.size.value } min={ filterOptions.size.min } max={ filterOptions.size.max } />
                    <PriceFilter from={ filter.price.min } to={ filter.price.max } min={ filterOptions.price.min } max={ convertCurrency(filterOptions.price.max).amount } currency={ currency } />
                    <ColorFilter colors={ filter.colors  } />
                    <section>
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

export default Filter;
