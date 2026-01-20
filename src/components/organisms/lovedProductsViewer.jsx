import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import Product from "../molecules/product";
import { useGetNextLovedProductsInfiniteQuery } from "../../state/server/product";
import Loading from "../atoms/loading";
import { checkFilter } from "../../features/filter/actions";
import { selectedProductActions } from "../../state/client/selectedProduct";
import { useNavigate } from "react-router";
import { Button } from "reactstrap";
import { useTranslation } from "react-i18next";


const LovedProductViewer = () => {

    const { t } = useTranslation();

    const user = useSelector((state) => state.user );

    const { fetchNextPage, hasNextPage, isError, isFetching, isSuccess, data } = useGetNextLovedProductsInfiniteQuery({ user: user.id, count: 6 });console.log(data);

    return (
        <section style={ { width: "1460px", height: "100%" } }>
            {(isSuccess && data?.pages[0]) && <Viewer items={ Object.assign({}, ...data?.pages || []) }/>}
            {(isSuccess && !data?.pages[0]) && <>empty</>}
            { isFetching && <Loading /> }
            { isError && <>error</> }
            {!hasNextPage && <>END</>}
            <Button color="second" onClick={ fetchNextPage }>{t(`loved.buttons.loadMore`)}</Button>
        </section>
    )
}

export default LovedProductViewer

const Viewer = ({ items }) => {
    
    const goto = useNavigate();

    const dispatch = useDispatch();
    
    const filter = useSelector(state => state.filter);

    const viewProduct = useCallback((id, data) => {
        dispatch(selectedProductActions.ViewProduct({ id: id, data: data }));
        goto(`/store/${data["name"].toLowerCase()}/${id}/details`)
    }, [goto, dispatch]);

    return (
        <section className="storeproducts">
            { items && Object.keys(items)
                    .reverse()
                    .map((id) => {
                        return <Product key={ id } id={ id } data={ items[id] } outOfFilter={ !checkFilter(filter, items[id]) } onClick={viewProduct}/>
                    }
                ) 
            }
        </section>
    )
}
