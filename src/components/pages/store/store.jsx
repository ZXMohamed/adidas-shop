import { Fragment, memo } from "react";
import Filter from "../../organisms/filter/filter";
import AdsBanner from "../../organisms/adsBanner";
import ProductsViewer from "../../organisms/productsViewer";


function Store() { 

    return (
        <Fragment>
            <AdsBanner />
            <article className="storeproductscon">
                <Filter/>
                <ProductsViewer/>
            </article>
        </Fragment>
    )
}

export default memo(Store);


