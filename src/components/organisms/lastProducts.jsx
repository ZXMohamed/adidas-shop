import { useMemo } from "react";
import { buttons} from "../atoms/buttons/navButtons/buttons";
import NavButtons from "../atoms/buttons/navButtons/navButtons";
import Product from "../molecules/product";
import Loading from "../atoms/loading";
import { useTranslation } from "react-i18next";
import { useGetProductsByLimitQuery } from "../../state/server/product";
import useUser from "../../hooks/useUser";
import useConvertCurrency from "../../hooks/useConvertCurrency";
import Label from "../atoms/label";
import WordsPullUp from "../../animation/wordsUp";
import Typing from "../../animation/typing";
import FadeInUpScale from "../../animation/fadeInUpScale";
import MouseFollower from "../../animation/mouseFollower";


const LastProducts = () => {

    return (
        <article className="mx-auto pt-[100px] xl:py-[100px] bg-bg" >
            <FadeInUpScale>
                <section className="mx-auto w-full 2xl:w-[75%] h-full xl:h-[90%]">
                    <LastProductsHeader/>
                    <LastProductsViewer/>
                </section>
            </FadeInUpScale>
        </article>
    )
}

export default LastProducts;


function LastProductsHeader() {
    const { t } = useTranslation();

    return (
        <section className="relative z-10 flex flex-wrap justify-between items-center min-h-[15%] px-[7%] bg-accent py-5 xs:py-10" >
            <aside className="mb-[20px] flex flex-col justify-center" >
                <h2 className="flex flex-wrap [&>span]:text-[30px] [&>span]:md:text-[44px] [&>span]:text-primary-text mb-[7px]" >
                    <WordsPullUp text={ t("home.store.title") } />
                </h2>
                <h3 className="[&>span]:sm:text-[20px] [&>span]:md:text-[24px] [&>span]:text-muted-text mt-[15px]" >
                    <Typing text={ t("home.store.subtitle") } />
                </h3>
            </aside>
            <NavButtons size="lg" buttons={ [buttons.store, buttons.love, buttons.cart] } className="max-[1064px]:min-[400px]:justify-start max-xs:[&>div,&>a]:w-[50px] max-xs:[&>div,&>a]:h-[50px]" />
        </section>
    )
}


function LastProductsViewer() {

    const { t } = useTranslation();

    const { data: products, isSuccess: productsSuccess, isError: productsError, isLoading: productsLoading, error: ProductsErrorMessage } = useGetProductsByLimitQuery({ limit: 9 });
    
    const productsList = useMemo(() => (
        productsSuccess && products ?
            Object.keys(products).reverse() : []
    ), [products, productsSuccess]);

    const { user } = useUser();
    
    const { convertCurrency } = useConvertCurrency();

    return (
        <MouseFollower>
            <section className="relative top-0 max-h-[95%] bg-primary/40 grid grid-cols-1 min-[390px]:grid-cols-2 min-[820px]:grid-cols-3 overflow-hidden p-[3%] w-full max-lg:gap-3 gap-10" >
                { productsLoading && <Loading className="col-span-3" /> }
                {
                    (productsSuccess && products) && productsList.map((id) => {
                        
                        const { amount, currency } = convertCurrency(products[id].price);

                        const lowerCaseName = products[id].name.toLowerCase();

                        return <Product
                            key={ id }
                            data={ { ...products[id], id, price: amount, productCurrency: products[id].currency} }
                            user={ user.id }
                            outOfFilter={ false }
                            currency={ currency }
                            path={ { to: `/store/${lowerCaseName}/${id}/details` } }
                        />
                    })
                }
                { products === null && <Label title={ t(`label.info`) } message={ t(`home.store.empty`) } className={ "bg-info" } /> }
                { productsError && <Label title={ t(`label.error`) } message={ ProductsErrorMessage } className={ "bg-error" } /> }
            </section>
        </MouseFollower>
    )
}
