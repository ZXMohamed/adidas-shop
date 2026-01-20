import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Product from "../molecules/product";
import Pagination from "../atoms/Pagination";
import { useGetNextProductsInfiniteQuery } from "../../state/server/product";
import Loading from "../atoms/loading";
import { checkFilter } from "../../features/filter/actions";
import { selectedProductActions } from "../../state/client/selectedProduct";
import { useNavigate } from "react-router";


const ProductsViewer = () => {

    const { fetchNextPage, hasNextPage, isError, isFetching, isSuccess, data } = useGetNextProductsInfiniteQuery({ count: 9 });

    const selectedPage = useSelector((state) => state.selectedPage);

    useEffect(() => {
        if (data?.pages.length < selectedPage.selected) {
            fetchNextPage();
        }
    }, [selectedPage.selected, data]);

    return (
        <section style={ { width: "1460px", height: "100%" } }>
            {(isSuccess && data?.pages) && <Viewer items={ data } selectedPage={ selectedPage.selected } />}
            {(isSuccess && !data?.pages) && <>empty</>}
            { isFetching && <Loading /> }
            {isError && <>error</>}
            <Pagination count={4} hasNext={hasNextPage} />
        </section>
    )
}

export default ProductsViewer

const Viewer = ({ items, selectedPage }) => {
    
    const goto = useNavigate();

    const dispatch = useDispatch();
    
    const filter = useSelector(state => state.filter);

    const viewProduct = useCallback((id, data) => {
        dispatch(selectedProductActions.ViewProduct({ id: id, data: data }));
        goto(`/store/${data["name"].toLowerCase()}/${id}/details`)
    }, [goto, dispatch]);

    return (
        <section className="storeproducts">
            { items.pages[selectedPage - 1] &&
                Object.keys(items.pages[selectedPage - 1])
                    .reverse()
                    .map((id) => {
                        const data = items.pages[selectedPage - 1][id];
                        return <Product key={ id } id={ id } data={ data } outOfFilter={ !checkFilter(filter, data) } onClick={viewProduct}/>
                    }
                ) 
            }
        </section>
    )
}
