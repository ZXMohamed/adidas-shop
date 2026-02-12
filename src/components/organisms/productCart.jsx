import { useRef } from "react";
import ProductCartButton from "../atoms/buttons/productCartButton";
import { X } from "lucide-react";
import { useGetNextCartProductsInfiniteQuery } from "../../state/server/cart";
import { useSelector } from "react-redux";
import CartItem from "../molecules/cartItem";
import Loading from "../atoms/loading";

function ProductCart() {

    const cartPool = useRef();

    const user = useSelector((state) => state.user );

    const { fetchNextPage, hasNextPage, isError, isFetching, isSuccess, data } = useGetNextCartProductsInfiniteQuery({ user: user.id, count: 7 });console.log(data);

    const fetchOnScrollDown = (e) => {
        const reachDown = (e.target.scrollHeight - e.target.clientHeight - e.target.scrollTop) < 5;
        
        if (reachDown && hasNextPage) {
            fetchNextPage()
        }
    }

    return (
        <>
            <section>
                { isFetching && <Loading /> }
                { (isSuccess && Object.keys(data.pages).length == 0) && <span >No one commented here yet !</span> }
                { isError && <>error</>}
            </section>
            <section ref={ cartPool } className="" onScroll={fetchOnScrollDown}>
                { isSuccess && Object.keys(data.pages).map((id)=><CartItem/>)}
            </section>
            <section>
                { !hasNextPage && <span >No more comments !</span> }
            </section>
        </>
    )
}

export default ProductCart;