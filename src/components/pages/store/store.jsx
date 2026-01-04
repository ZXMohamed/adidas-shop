import { Fragment, memo } from "react";
import Filter from "../../organisms/filter/filter";
import AddsBanner from "../../organisms/addsBanner/addsBanner";
import ProductsViewer from "../../organisms/productsViewer/productsViewer";


function Store() { 

    return (
        <Fragment>
            <AddsBanner />
            <section className="storeproductscon">
                <Filter/>
                <ProductsViewer/>
            </section>
        </Fragment>
    )
}

export default memo(Store);


