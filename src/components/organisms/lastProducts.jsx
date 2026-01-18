import { buttons, buttonsStyle} from "../atoms/buttons/navButtons/buttons";
import NavButtons from "../atoms/buttons/navButtons/navButtons";
import Product from "../molecules/product";
import Loading from "../atoms/loading";
import { useTranslation } from "react-i18next";
import { useGetProductsByLimitQuery } from "../../state/server/product";
import { useCallback } from "react";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { selectedProductActions } from "../../state/client/selectedProduct";


const LastProducts = () => {
    
    const { t } = useTranslation();
    
    const goto = useNavigate();

    const { data, isSuccess, isError, isLoading } = useGetProductsByLimitQuery({ limit: 9 });

    const dispatch = useDispatch();

    const viewProduct = useCallback((id, data) => {
        dispatch(selectedProductActions.ViewProduct({ id: id, data: data }));
        goto(`/store/${data["name"].toLowerCase()}/${id}/details`)
    }, [goto, dispatch]);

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
                            Object.keys(data).reverse().map((id) => <Product key={ id } data={ data[id] } id={ id } applyfilter={ false } onClick={ viewProduct } />)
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