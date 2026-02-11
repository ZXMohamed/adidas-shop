import { buttons} from "../atoms/buttons/navButtons/buttons";
import NavButtons from "../atoms/buttons/navButtons/navButtons";
import Product from "../molecules/product";
import Loading from "../atoms/loading";
import { useTranslation } from "react-i18next";
import { useGetByLimitQuery } from "../../state/server/product";
import { ListX } from "lucide-react";


const LastProducts = () => {
    const { t } = useTranslation();
    const { data, isSuccess, isError, isLoading } = useGetByLimitQuery({ limit: 9 });

    return (
        <article className="mx-auto pt-[100px] xl:py-[100px] bg-bg" >
            <section className="mx-auto w-full 2xl:w-[75%] h-full xl:h-[90%]">
                <section className="relative flex flex-wrap justify-between items-center min-h-[15%] px-[7%] bg-accent py-5 xs:py-10" >
                        <aside className="mb-[20px] flex flex-col justify-center" >
                            <h2 className="text-[30px] md:text-[44px] text-primary-text mb-[7px]" >{t("home.store.title")}</h2>
                            <h3 className="sm:text-[20px] md:text-[24px] text-muted-text mt-[15px]" >{t("home.store.subtitle")}</h3>
                        </aside>
                        <NavButtons variant="big" buttons={[buttons.store, buttons.love, buttons.cart]} className="max-[1064px]:min-[400px]:justify-start"/>
                </section>
                <section className="relative top-0 max-h-[95%] bg-primary grid grid-cols-1 min-[380px]:grid-cols-2 md:grid-cols-3 overflow-hidden p-[3%] w-full max-lg:gap-3 gap-10" >
                    { isLoading && <Loading className="col-span-3" /> }
                    {
                        (isSuccess && data) ? 
                            Object.keys(data).reverse().map((id) =>
                            <div className="w-full h-full flex justify-center items-center" key={ id } >        
                                <Product key={ id } data={ data[id] } id={ id } applyfilter={ false } />
                            </div>)
                            :    
                            <span className="text-error"><ListX size={ 50} /></span>
                    }
                    {isError && <span className="text-error"><ListX size={ 50} /></span>}
                </section>
            </section>
        </article>
    )
}

export default LastProducts;

//w-full min-[380px]:w-[250px] min-[450px]:w-[250px] sm:w-[400px] 2xl:w-[360px] h-full min-[380px]:h-[280px] min-[450px]:h-[340px] sm:h-[500px]