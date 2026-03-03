import { useMemo } from "react";
import { useSelector } from "react-redux";
import Product from "../molecules/product";
import { useGetNextLovedProductsInfiniteQuery } from "../../state/server/product";
import Loading from "../atoms/loading";
import { checkFilter } from "../../features/filter/actions";
import { useTranslation } from "react-i18next";
import { ChevronDown } from "lucide-react";
import useUser from "../../hooks/useUser";
import useConvertCurrency from "../../hooks/useConvertCurrency";
import Label from "../atoms/label";


const LovedProductViewer = () => {

    const { t } = useTranslation();

    const { user } = useUser();

    const { fetchNextPage, hasNextPage, isError : lovedProductsError, isFetching:lovedProductsFetching, isSuccess:lovedProductsSuccess, data:lovedProductsData } = useGetNextLovedProductsInfiniteQuery({ user: user.id, count: 6 });

    const lovedItems = useMemo(() => Object.assign({}, ...lovedProductsData?.pages || []), [lovedProductsData?.pages]);

    return (
        <section className="h-full w-full pb-[70px] order-3 animateSlow">
            <h1 className="text-[40px] sm:text-[60px] lg:text-[80px] 2xl:text-[100px] text-primary-text max-lg:w-full max-lg:text-center">{t(`loved.title`)}</h1>
            
            { (lovedProductsSuccess && lovedProductsData?.pages[0]) &&
                <Viewer items={ lovedItems } /> }
            
            { lovedProductsFetching && <Loading className="py-5" /> }
            
            { (lovedProductsSuccess && !lovedProductsData?.pages[0]) &&
                <Label title={ t(`label.info`) } message={ t(`loved.empty`) } className="bg-info" /> }
            
            { lovedProductsError &&
                <Label title={ t(`label.error`) } message={ t(`loved.cantLoad`) } className="bg-error" /> }
            
            { !lovedProductsFetching && <section className="w-full flex justify-center items-center">
                <button className={ "paginationButton paginationLoadButton" } onClick={ fetchNextPage } disabled={ !hasNextPage } >
                    {
                        hasNextPage ?
                            <ChevronDown />
                            :
                            t(`loved.buttons.end`)
                    }
                </button>
            </section> }
        </section>
    )
}

export default LovedProductViewer

const Viewer = ({ items }) => {

    const { convertCurrency } = useConvertCurrency();
    
    const filter = useSelector(state => state.filter);

    const { user } = useUser();

    return (
        <section className="grid grid-cols-1 xs:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-10 lg:gap-20 xl:gap-10 pt-[10px] pb-[50px] px-[5px] 2xl:px-[5%] mx-auto animateSlow">
            { items && Object.keys(items)
                    .reverse()
                    .map((id) => {
                        const {currency, amount} = convertCurrency(items[id].price);
                        return <Product
                            key={ id }
                            id={ id }
                            photos={ items[id].photos }
                            name={ items[id].name }
                            sumRate={ items[id]["sum-rate"] }
                            nRate={ items[id]["n-rate"] }
                            productCurrency={ items[id].currency }
                            currency={ currency }
                            price={ amount }
                            loved={ items[id].loved }
                            stock={ items[id].stock }
                            user={ user.id }
                            path={ { to: `/store/${items[id].name.toLowerCase()}/${id}/details`, state: { id, items: items } } }
                            outOfFilter={ !checkFilter(filter, { category: items[id].category, size: items[id].size, price: amount, colors: items[id].color }) }
                            className={ "rounded-[20px]" }
                        />
                    }
                ) 
            }
        </section>
    )
}
