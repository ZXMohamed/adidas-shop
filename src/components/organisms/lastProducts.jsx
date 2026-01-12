import { buttons, buttonsStyle} from "../atoms/buttons/navButtons/buttons";
import NavButtons from "../atoms/buttons/navButtons/navButtons";
import Product from "../molecules/product/product";
import Loading from "../molecules/loading";
import { useTranslation } from "react-i18next";
import { useGetByLimitQuery } from "../../state/server/product";


const LastProducts = () => {
    const { t } = useTranslation();
    const { data, isSuccess, isError, isLoading } = useGetByLimitQuery({ limit: 9 });

    return (
        <article className="productsec">
            <section className="productcon">
                <section className="productheadercon">
                    <aside className="productheadertxt">
                        <h2 className="productheader">{ t(`home.store.title`) }</h2>
                        <h3 className="productsubtxt">{ t(`home.store.subtitle`) }</h3>
                    </aside>
                    <NavButtons appearance={ buttonsStyle.big } buttons={ [buttons.store, buttons.love, buttons.cart] } />
                </section>
                <section className="indexlastproducts w-100">
                    { isLoading && <Loading /> }
                    {
                        (isSuccess && data) ? 
                            Object.keys(data).reverse().map((id) => <Product key={ id } data={ data[id] } id={ id } applyfilter={ false } />)
                            :    
                            <>empty</>
                    }
                    {isError && <>error</>}
                </section>
            </section>
        </article>
    )
}

export default LastProducts;