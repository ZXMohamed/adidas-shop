import { memo, useEffect, useMemo, useState } from "react";

import { buttons, buttonsStyle} from "../atoms/buttons/navButtons/buttons";
import NavButtons from "../atoms/buttons/navButtons/navButtons";
import Product from "../molecules/product/product";


import { app } from "../../config/firebaseconfig";
import { get, getDatabase, limitToLast, orderByKey, query, ref } from "firebase/database";

import Loading from "../molecules/loading";


const db = getDatabase(app);

const Lastproducts = memo(() => {

    const [products, setproducts] = useState([]);

    const shortButtonsFunctions = useMemo(() => ([ buttons.store, buttons.love, buttons.cart ]), []);
    useEffect(() => {
        const lastproducts = [];
        const lastproductsref = query(ref(db, "/Products"), orderByKey(), limitToLast(9));
        get(lastproductsref).then((products) => {
            Object.keys(products.val()).map((id, inx) => {
                lastproducts.push(
                    <Product key={ inx } data={ products.val()[id] } id={ id } applyfilter={ false } />
                )
            })
            lastproducts.reverse();
            setproducts(lastproducts);
        })
    }, [])


    return (
        <section className="productsec">
            <section className="productcon">
                <section className="productheadercon">
                    <aside className="productheadertxt">
                        <h2 className="productheader">Last styles from adidas</h2>
                        <p className="productsubtxt">This styles from 2020</p>
                    </aside>
                    <NavButtons apperance={ buttonsStyle.big } buttons={ shortButtonsFunctions } />
                </section>
                <section className="indexlastproducts w-100">
                    {
                        products.length <= 0 ?
                            <Loading/>
                            :
                            products
                    }
                </section>
            </section>
        </section>
    )
})

export default Lastproducts;