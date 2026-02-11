import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import Product from "../molecules/product";
import { useGetNextLovedProductsInfiniteQuery } from "../../state/server/product";
import Loading from "../atoms/loading";
import { checkFilter } from "../../features/filter/actions";
import { selectedProductActions } from "../../state/client/selectedProduct";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import { convertCurrency } from "../../features/currency/actions";
import { ChevronDown } from "lucide-react";


const LovedProductViewer = () => {

    const { t } = useTranslation();

    const user = useSelector((state) => state.user );

    const { fetchNextPage, hasNextPage, isError, isFetching, isSuccess, data } = useGetNextLovedProductsInfiniteQuery({ user: user.id, count: 6 });

    return (
        <section className="h-full pb-[70px] order-3 animateSlow">
            <h1 className="text-[40px] sm:text-[60px] lg:text-[80px] 2xl:text-[100px] text-primary-text max-lg:w-full max-lg:text-center">{t(`loved.title`)}</h1>
            {(isSuccess && data?.pages[0]) && <Viewer items={ Object.assign({}, ...data?.pages || []) }/>}
            {(isSuccess && !data?.pages[0]) && <span className="text-error"><ListX size={ 50} /></span>}
            { isFetching && <Loading className="py-5"/> }
            { isError && <span className="text-error"><ListX size={ 50} /></span> }
            { !isFetching && <section className="w-full flex justify-center items-center">
                <button className={ "cursor-pointer selection:bg-transparent selection:text-auto rounded-full border-1 border-muted sm:w-[70px] sm:h-[70px] w-[65px] h-[65px] flex justify-center items-center font-bold hover:bg-primary text-muted-text hover:text-primary-text active:scale-[0.8] text-[14px]" } onClick={ fetchNextPage } disabled={ !hasNextPage } >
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
    
    const goto = useNavigate();

    const { rates, selected: selectedCurrency } = useSelector(state => state.currency);

    const dispatch = useDispatch();
    
    const filter = useSelector(state => state.filter);

    const viewProduct = useCallback((id, data) => {
        dispatch(selectedProductActions.ViewProduct({ id: id, data: data }));
        goto(`/store/${data["name"].toLowerCase()}/${id}/details`)
    }, [goto, dispatch]);

    return (
        <section className="grid grid-cols-1 xs:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-10 lg:gap-20 xl:gap-10 pt-[10px] pb-[50px] px-[5px] 2xl:px-[5%] mx-auto animateSlow">
            { items && Object.keys(items)
                    .reverse()
                    .map((id) => {
                        return <Product key={ id } id={ id } data={ items[id] } outOfFilter={ !checkFilter(filter, { category: items[id].category, size: items[id].size, price: convertCurrency(rates[selectedCurrency], items[id].price), colors: items[id].color }) } onClick={viewProduct}/>
                    }
                ) 
            }
        </section>
    )
}
