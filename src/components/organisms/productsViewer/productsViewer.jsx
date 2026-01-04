import { useState, useEffect, memo } from "react";
import { useDispatch, useSelector } from "react-redux";
import Product from "../../molecules/product/product";
import { endAt, get, getDatabase, limitToFirst, limitToLast, orderByKey, query, ref, startAt } from "firebase/database";
import { NavNext, NavPrev, SetupStore } from "../../../state/events";
import { storeActions } from "../../../state/client/store";

const db = getDatabase();

const ProductsViewer = memo(() => {
    const [products, setproducts] = useState([]);
    
    const store = useSelector(state => state.store);
    const filter = useSelector(state => state.filter);

    
    const createView = () => { 
        const productsArr = []
        Object.keys(store.items).map((id) => {
            productsArr.push(<Product key={ id } id={ id } data={ store.items[id] } applyfilter />)
        })
        setproducts(productsArr.reverse());
    }

    useEffect(() => {
        createView();
    }, [store.items, filter]);

    return (
        <section style={ { width: "1460px", height: "100%" } }>
            <section className="storeproducts">
                { products }
            </section>
            <Navigator/>
        </section>
    )
})

export default ProductsViewer

const Navigator = memo(()=> {

    const store = useSelector(state => state.store);
    const dispatch = useDispatch();
    
    const next = async () => {
        if (store.firstPos != store.nextPos) {
                const itemsRef = query(ref(db, "/Products"), orderByKey(), endAt(store.nextPos), limitToLast(store.quantity));
                const items = await get(itemsRef);
                if (items.exists()) {
                    window.scrollTo(0, 0);
                    dispatch(storeActions.NavNext({ items: items.val() } ));
                }
        }
        
    }
    const prev = async() => {
        if (store.lastPos != store.prevPos) {
                const itemsRef = query(ref(db, "/Products"), orderByKey(), startAt(store.prevPos), limitToFirst(store.quantity));
                const items = await get(itemsRef);
                if (items.exists()) {
                    window.scrollTo(0, 0);
                    dispatch(storeActions.NavPrev( { items: items.val() } ));
                }
        }
        
    }
    useEffect(() => {
        if (!Object.keys(store.items).length) {
            const s = async () => {
                const lastPosRef = query(ref(db, "/Products"), orderByKey(), limitToLast(1));
                const lastPos = await get(lastPosRef);
                const firstPosRef = query(ref(db, "/Products"), orderByKey(), limitToFirst(1));
                const firstPos = await get(firstPosRef);
                if (firstPos.val() && lastPos.val()) {
                    dispatch(storeActions.SetupStore({
                            lastPos: Object.keys(lastPos.val())[0],
                            firstPos: Object.keys(firstPos.val())[0]
                        }));
                    await next()
                }
            
            }
            s();
        }
        
    }, [])

    return (
        <section className="navigator">
            <button  onClick={()=>prev()}>&#xf104;</button>
            <button  onClick={()=>next()}>&#xf105;</button>
        </section>
    )
})
