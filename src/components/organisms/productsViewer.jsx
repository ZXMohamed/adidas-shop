import { useSelector } from "react-redux";
import Product from "../molecules/product";
import Pagination from "../atoms/Pagination";
import { useGetNextProductsInfiniteQuery } from "../../state/server/product";
import Loading from "../atoms/loading";
import { checkFilter } from "../../features/filter/actions";
import Label from "../atoms/label";
import { useTranslation } from "react-i18next";
import useConvertCurrency from "../../hooks/useConvertCurrency";
import useUser from "../../hooks/useUser";
import usePagination from "../../hooks/usePagination";


const ProductsViewer = () => {

    const { t } = useTranslation();

    const { fetchNextPage, hasNextPage, isError : productsError, error : productsErrorMessage, isFetching : productsFetching, isSuccess : productsSuccess, data : productsData } = useGetNextProductsInfiniteQuery({ count: 9 },
        {
            selectFromResult: (result) => {
                //*when reach end, last page will be equal null
                //*here we clean (remove) this null page
                const pages = result.data?.pages;
                let safePages = pages;
                if (pages && pages[pages.length - 1] == null) {
                    safePages = pages.slice(0, -1);
                }
                //*if no null page return pages as it is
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

    const { selectedPage, indexPos, getNextPage, onIndexing, onSelectPage } = usePagination(fetchNextPage);
    

    return (
        <section className="h-full w-full pb-[70px] order-3 animateSlow">
            { (productsSuccess && !productsData) &&
                <Label title={ t(`label.info`) } message={ t(`store.products.empty`) } className="bg-info" /> }
            
            { productsError &&
                <Label title={ t(`label.error`) } message={ productsErrorMessage } className="bg-error" /> }
            
            { productsFetching &&
                <Loading className="justify-center my-10" /> }
            
            { (productsSuccess && productsData) &&
                <Viewer items={ productsData } selectedPage={ selectedPage } /> }
            
            <Pagination count={ 4 } pagesNum={ productsData?.pages?.length } pos={ indexPos} selected={selectedPage} hasNext={ hasNextPage } getNextPage={ getNextPage } onIndexing={onIndexing} onSelectPage={onSelectPage} />
        </section>
    )
}

export default ProductsViewer


const Viewer = ({ items, selectedPage }) => {

    const { convertCurrency } = useConvertCurrency();

    const filter = useSelector(state => state.filter);

    const { user } = useUser();

    return (
        <section className="grid grid-cols-1 xs:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-10 lg:gap-20 xl:gap-10 pt-[50px] lg:pt-[10px] pb-[50px] px-[5px] 2xl:px-[5%] mx-auto animateSlow">
            { items.pages[selectedPage] &&
                Object.keys(items.pages[selectedPage])
                    .reverse()
                    .map((id) => {
                        const data = items.pages[selectedPage][id];
                        const { currency, amount} = convertCurrency(data.price);
                        return <Product
                            key={ id }
                            id={ id }
                            photos={ data.photos }
                            name={ data.name }
                            sumRate={ data["sum-rate"] }
                            nRate={ data["n-rate"] }
                            productCurrency={ data.currency }
                            currency={ currency }
                            price={ amount }
                            loved={ data.loved }
                            stock={ data.stock }
                            user={ user.id }
                            path={ { to: `/store/${data.name.toLowerCase()}/${id}/details`, state: { id, data: data } } }
                            outOfFilter={ !checkFilter(filter, { category: data.category, size: data.size, price: amount, colors: data.color }) }
                            className={ "rounded-[20px]" }
                        />
                    }
                ) 
            }
        </section>
    )
}
