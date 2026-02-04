import { Fragment, memo } from "react";
import Filter from "../../organisms/filter/filter";
import AdsBanner from "../../organisms/adsBanner";
import LovedProductViewer from "../../organisms/lovedProductsViewer";


function Store() { 

    return (
        <Fragment>
            <AdsBanner />
            <article className="flex w-full mx-auto lg:mt-[-170px] xl:mt-[-170px] relative top-0 z-[5] bg-[linear-gradient(180deg,transparent_0px,var(--color-bg)_5%_100%)]">
                <Filter/>
                <LovedProductViewer/>
            </article>
        </Fragment>
    )
}

export default memo(Store);
