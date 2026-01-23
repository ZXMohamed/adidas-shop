import { useEffect } from "react";
import { Outlet, useNavigate, useParams } from "react-router";
import { useGetProductByIdMutation, useLazyGetProductLoveCountQuery, useLazyGetProductRateValueQuery } from "../../../state/server/product";
import { useGetNextCommentsInfiniteQuery } from "../../../state/server/comments";
import { useSelector } from "react-redux";


function Product() {//! if no id wrong id back

    const goto = useNavigate();
    const urlParam = useParams();

    const [getProduct, productStatus] = useGetProductByIdMutation();
    const product = useSelector(state => state.selectedProduct);

    const [getLoveCount, loveCountStatus] = useLazyGetProductLoveCountQuery();//*when change love this query will get new value from db instead of trigger product mutation to get all product data again include love new value 
    const [getRateValue, rateValueStatus] = useLazyGetProductRateValueQuery();//*when change rate this query will get new value from db instead of trigger product mutation to get all product data again include rate new value 

    const comments = useGetNextCommentsInfiniteQuery({ id: urlParam.id || product.id, count: 7 });console.log(comments.data);

    const user = useSelector(state => state.user);

    useEffect(() => {
        //*when user click on product, it saved in RTK (selectedProduct) instead of request
        //*it again from server, so when open product page it load faster from RTK
        //*but if user open product page through link (not through site or click on product),
        //*RTK query request the product from server and set it in RTK (selectedProduct) => (a single source of truth)
        //*and display it in product page
        if (((!product.id || !product.data) || (urlParam.id != product.id)) && urlParam.id) {
            getProduct({ id: urlParam.id });
        } else if (!urlParam.id) {
            goto("/notfound");
        }
    }, []);//*this happen (once)

    
    return (
        <article className="productshowcon">
            <section className="productshow productshowanimat">
                { <Outlet context={
                    {
                        product: {
                            product, status: productStatus, getProduct,
                            loveCount: {
                                getLoveCount, status: loveCountStatus
                            },
                            rateValue: {
                                getRateValue, status: rateValueStatus
                            }
                        }, comments: {
                            ...comments, list: Object.assign({}, ...comments.data?.pages || [])
                        }, user
                    } } /> }
            </section>
        </article>
    )
}

export default Product;