import { db } from "../../services/firebase";
import { endAt, get, limitToLast, orderByKey, query, ref, remove, update } from "firebase/database";
import paths from "../../data/dbPaths.json";
import { getProductById } from "../products/actions";


//*cart
export const getNextCartProducts = async (user, count, position) => {
    if (!count) return null;
    let dataQuery;
    if (!position) {
        dataQuery = query(ref(db, paths.userCart.replace("%user%", user)), orderByKey(), limitToLast(count));
    } else {
        dataQuery = query(ref(db, paths.userCart.replace("%user%", user)), orderByKey(), endAt(position), limitToLast(count));
    }
    const ids = await get(dataQuery);
    const data = {};
    if (ids.exists()) {
        for (let id in ids.val()) {
            const product = await getProductById(id);
            if (product.exists()) {
                Object.assign(data, product.val());
            }
        }
        return data;
    }

    return null;
}
export const isInCart = async (id, user) => {
    if (!id || !user) return null;
    try {
        return await get(ref(db, paths.userCart.replace("%user%", user) + "/" + id));
    } catch (error) {
        return {error}
    }
}
export const addToCart = async (id, user) => {
    if (!id || !user) return null;
    try {        
        const requests = [];
        requests.push(update(ref(db, paths.userCart.replace("%user%", user)), { [id]: true }));
        return await Promise.all(requests);
    } catch (error) {
        return {error}
    }
}
export const removeFromCart = async (id, user) => {
    if (!id || !user) return null;
    try {        
        const requests = [];
        requests.push(remove(ref(db, paths.userCart.replace("%user%", user) + "/" + id)));
        return await Promise.all(requests);
    } catch (error) {
        return {error}
    }
}