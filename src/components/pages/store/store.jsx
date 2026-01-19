import { Fragment, memo } from "react";
import Filter from "../../organisms/filter";
import AddsBanner from "../../organisms/addsBanner";
import ProductsViewer from "../../organisms/productsViewer";


function Store() { 

    return (
        <Fragment>
            <AddsBanner />
            <article className="storeproductscon">
                <Filter/>
                <ProductsViewer/>
            </article>
        </Fragment>
    )
}

export default memo(Store);


