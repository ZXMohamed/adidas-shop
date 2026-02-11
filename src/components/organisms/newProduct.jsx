import { lazy, Suspense } from "react";
import Loading from "../atoms/loading";


const LazyNewProduct = lazy(() => import('./lazyNewProduct'));

const NewProduct = () => {

    return (
        <Suspense fallback={<Loading/>}>
            <LazyNewProduct />
        </Suspense>
    )

}


export default NewProduct;