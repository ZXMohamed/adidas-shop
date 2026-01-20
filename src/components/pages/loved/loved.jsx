import { Fragment, memo } from "react";
import Filter from "../../organisms/filter";
import AdsBanner from "../../organisms/adsBanner";
import LovedProductViewer from "../../organisms/lovedProductsViewer";


function Store() { 

    return (
        <Fragment>
            <AdsBanner />
            <article className="storeproductscon">
                <Filter/>
                <LovedProductViewer/>
            </article>
        </Fragment>
    )
}

export default memo(Store);
