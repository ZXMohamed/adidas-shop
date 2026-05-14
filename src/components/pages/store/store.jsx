import { Fragment, memo } from "react";
import Filter from "../../organisms/filter/filter";
import AdsBanner from "../../organisms/adsBanner";
import ProductsViewer from "../../organisms/productsViewer";


function Store() { 

    return (
        <Fragment>
            <AdsBanner />
            <article className="flex w-full mx-auto lg:mt-[-70px] xl:mt-[-170px] relative top-0 z-[5] lg:bg-(image:--storeLayoutGradient-lg) xl:bg-(image:--storeLayoutGradient-xl) ">
                <Filter />
                <ProductsViewer/>
            </article>
        </Fragment>
    )
}

export default memo(Store);


