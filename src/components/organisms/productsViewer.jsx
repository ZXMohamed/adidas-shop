import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import Product from "../molecules/product";
import Pagination from "../atoms/Pagination";
import { useGetNextProductsInfiniteQuery } from "../../state/server/product";
import Loading from "../atoms/loading";
import { checkFilter } from "../../features/filter/actions";
import { selectedProductActions } from "../../state/client/selectedProduct";
import { useNavigate } from "react-router";
import { convertCurrency } from "../../features/currency/actions";
import { storePaginationActions } from "../../state/client/pagination";


const ProductsViewer = () => {

    const { fetchNextPage, hasNextPage, isError, isFetching, isSuccess, data } = useGetNextProductsInfiniteQuery({ count: 9 },
        {
            selectFromResult: (result) => {
                //*when reach end last page it will be equal null
                //*here we clean / remove this null page
                const pages = result.data?.pages;
                let safePages = pages;
                if (pages && pages[pages.length - 1] == null) {
                    safePages = pages.slice(0, -1);
                }
                return result && {
                    ...result,
                    data: result.data && {
                        pageParams: result.data.pageParams,
                        pages:  safePages
                    },
                }
            }
        }
    );

    const storePagination = useSelector((state) => state.storePagination);
    const dispatch = useDispatch();

    const getNextPage = () => {
        fetchNextPage();
        window.scrollTo(0, 0);
    }
    
    const onIndexing = (pagesPos) => {
        dispatch(storePaginationActions.setStorePagination({ selected: storePagination.selected, pos: pagesPos }));
    }

    const onSelectPage = (newSelected) => {
        if (newSelected != storePagination.selected) {
            dispatch(storePaginationActions.setStorePagination({ selected: newSelected, pos: storePagination.pos }));
            window.scrollTo(0, 0);
        }
    }

    return (
        <section className="h-full pb-[70px] order-3 animateSlow">
            {(isSuccess && !data) && <span className="text-error"><ListX size={ 50} /></span>}
            {isError && <span className="text-error"><ListX size={ 50} /></span>}
            { isFetching && <Loading className="justify-center my-10"/> }
            {(isSuccess && data) && <Viewer items={ data } selectedPage={ storePagination.selected } />}
            <Pagination count={ 4 } pagesNum={ data?.pages?.length } pos={ storePagination.pos} selected={storePagination.selected} hasNext={ hasNextPage } getNextPage={ getNextPage } onIndexing={onIndexing} onSelectPage={onSelectPage} />
        </section>
    )
}

export default ProductsViewer


const Viewer = ({ items, selectedPage }) => {
    
    const goto = useNavigate();

    const { rates, selected: selectedCurrency } = useSelector(state => state.currency);

    const dispatch = useDispatch();
    
    const filter = useSelector(state => state.filter);

    const viewProduct = useCallback((id, data) => {
        dispatch(selectedProductActions.ViewProduct({ id: id, data: data }));
        goto(`/store/${data["name"].toLowerCase()}/${id}/details`)
    }, [goto, dispatch]);

    return (
        <section className="grid grid-cols-1 xs:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-10 lg:gap-20 xl:gap-10 pt-[50px] lg:pt-[10px] pb-[50px] px-[5px] 2xl:px-[5%] mx-auto animateSlow">
            { items.pages[selectedPage] &&
                Object.keys(items.pages[selectedPage])
                    .reverse()
                    .map((id) => {
                        const data = items.pages[selectedPage][id];
                        return <Product key={ id } id={ id } data={ data } outOfFilter={ !checkFilter(filter, { category: data.category, size: data.size, price: convertCurrency(rates[selectedCurrency], data.price), colors: data.color }) } onClick={viewProduct}/>
                    }
                ) 
            }
        </section>
    )
}
