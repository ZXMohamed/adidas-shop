import { Fragment, memo } from "react";
import Filter from "../../organisms/filter/filter";
import AddsBanner from "../../organisms/addsBanner";
import ProductsViewer from "../../organisms/productsViewer";


function Store() { 

    return (
        <Fragment>
            <AddsBanner />
            <article className="flex w-full mx-auto lg:mt-[-70px] xl:mt-[-170px] relative top-0 z-[5] bg-[linear-gradient(180deg,transparent_0px,var(--color-bg)_7%_100%)]">
                <Filter />
                <ProductsViewer/>
            </article>
        </Fragment>
    )
}

export default memo(Store);


