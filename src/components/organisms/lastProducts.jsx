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



const LastProducts = () => {

    const { t } = useTranslation();

    const { data: products, isSuccess: productsSuccess, isError: productsError, isLoading: productsLoading, error: ProductsErrorMessage } = useGetProductsByLimitQuery({ limit: 9 });
    
    const { user } = useUser();
    
    const convertCurrency = useConvertCurrency();

    return (
        <article className="mx-auto pt-[100px] xl:py-[100px] bg-bg" >
            <FadeInUpScale>
                <section className="mx-auto w-full 2xl:w-[75%] h-full xl:h-[90%] ">
                    <section className="relative flex flex-wrap justify-between items-center min-h-[15%] px-[7%] bg-accent py-5 xs:py-10" >
                        <aside className="mb-[20px] flex flex-col justify-center" >
                            <h2 className="flex flex-wrap [&>div]:text-[30px] [&>div]:md:text-[44px] [&>div]:text-primary-text mb-[7px]" ><WordsPullUp text={ t("home.store.title") }></WordsPullUp></h2>
                            <h3 className="[&>span]:sm:text-[20px] [&>span]:md:text-[24px] [&>span]:text-muted-text mt-[15px]" ><Typing text={ t("home.store.subtitle") }></Typing></h3>
                        </aside>
                        <NavButtons size="lg" buttons={ [buttons.store, buttons.love, buttons.cart] } className="max-[1064px]:min-[400px]:justify-start" />
                    </section>
                    <section className="relative top-0 max-h-[95%] bg-primary grid grid-cols-1 min-[390px]:grid-cols-2 min-[820px]:grid-cols-3 overflow-hidden p-[3%] w-full max-lg:gap-3 gap-10" >
                        { productsLoading && <Loading className="col-span-3" /> }
                        {
                            (productsSuccess && products) &&
                            Object.keys(products).reverse().map((id) => {
                                const { amount, currency } = convertCurrency(products[id].price);
                                return (<Product key={ id } id={ id } photos={ products[id].photos } name={ products[id].name } sumRate={ products[id]["sum-rate"] } nRate={ products[id]["n-rate"] } currency={ currency } productCurrency={ products[id].currency } price={ amount } loved={ products[id].loved } stock={ products[id].stock } user={ user.id } outOfFilter={ false } path={ { to: `/store/${products[id]["name"].toLowerCase()}/${id}/details`, state: { id, data: products[id] } } } />);
                            })
                        }
                        { products === null && <Label title={ t(`label.info.title`) } message={ t(`home.store.empty`) } className={ "bg-info" } /> }
                        { productsError && <Label title={ t(`label.error.title`) } message={ ProductsErrorMessage } className={ "bg-error" } /> }
                    </section>
                </section>
            </FadeInUpScale>
        </article>
    )
}

export default LastProducts;

//w-full min-[380px]:w-[250px] min-[450px]:w-[250px] sm:w-[400px] 2xl:w-[360px] h-full min-[380px]:h-[280px] min-[450px]:h-[340px] sm:h-[500px]


