import { Fragment, memo } from "react";
import Filter from "../../organisms/filter/filter";
import AdsBanner from "../../organisms/adsBanner";
import LovedProductViewer from "../../organisms/lovedProductsViewer";


function Store() { 

    return (
        <Fragment>
            <AdsBanner />
            <article className="flex w-full mx-auto mt-5 lg:mt-[-70px] xl:mt-[-180px] relative top-0 z-[5] lg:bg-(image:--storeLayoutGradient-lg) xl:bg-(image:--storeLayoutGradient-xl) ">
                <Filter/>
                <LovedProductViewer/>
            </article>
        </Fragment>
    )
}

export default memo(Store);
