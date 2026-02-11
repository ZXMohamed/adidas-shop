import { useEffect } from "react";
import { Outlet, useNavigate, useParams } from "react-router";
import { useGetProductByIdMutation, useLazyGetProductLoveCountQuery, useLazyGetProductRateValueQuery } from "../../../state/server/product";
import { useGetNextCommentInfiniteQuery } from "../../../state/server/comments";
import { useSelector } from "react-redux";


function Product() {

    const goto = useNavigate();
    const urlParam = useParams();

    const [getProduct, productStatus] = useGetProductByIdMutation();
    const product = useSelector(state => state.selectedProduct);

    const [getLoveCount, loveCountStatus] = useLazyGetProductLoveCountQuery();//*when change love this query will get new value from db instead of trigger product mutation to get all product data again include love new value 
    const [getRateValue, rateValueStatus] = useLazyGetProductRateValueQuery();//*when change rate this query will get new value from db instead of trigger product mutation to get all product data again include rate new value 

    const comments = useGetNextCommentInfiniteQuery({ id: urlParam.id || product.id, count: 7 });console.log(comments.data);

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
        <article className="mx-auto h-full xl:h-[919px] w-full flex items-center justify-center bg-no-repeat bg-[radial-gradient(farthest-side_at_100%_100%,var(--color-secondary)_0%,var(--color-muted)_80%,var(--color-secondary)_80.1%,var(--color-secondary)_100%)] dark:bg-[radial-gradient(farthest-side_at_100%_100%,var(--color-muted)_0%,var(--color-primary)_80%,var(--color-muted)_80.1%,var(--color-muted)_100%)] bg-[length:100%_180%] bg-left">
        <section className="rounded-2xl h-[70%] w-full px-2 xs:px-5 lg:px-10 xl:px-0 xl:max-w-[1344px] bg-no-repeat backdrop-blur-[20px] shadow-[3px_3px_10px_rgba(0,0,0,0.1)] flex justify-center items-center productMoveUp">
            <Outlet
                context={{
                        product: {
                        product,
                        status: productStatus,
                        getProduct,
                        loveCount: {
                            getLoveCount,
                            status: loveCountStatus,
                        },
                        rateValue: {
                            getRateValue,
                            status: rateValueStatus,
                        },
                        },
                        comments: {
                        ...comments,
                        list: Object.assign({}, ...(comments.data?.pages || []).reverse()),
                        },
                        user,
                    }
                }
            />
        </section>
        </article>

    )
}

export default Product;