import { child, endAt, get, limitToLast, orderByKey, push, query, ref, serverTimestamp, set } from "firebase/database";
import { db } from "../../services/firebase";
import paths from "../../data/dbPaths"; 
import { promise } from "zod";
import { getProductById } from "../products/actions";

export const sendOrder = async (user, order, orderInfo) => {

    if (!user || !order || !orderInfo) return null;
    try {    
        const oid = push(child(ref(db), paths.orders )).key;

        const data = {
            order,
            orderInfo,
            date: serverTimestamp()
        }

        const requests = [];
        requests.push(set(ref(db, paths.orders + "/" + oid), data));
        requests.push(set(ref(db, paths.userOrders.replace("%user%", user) + "/" + oid), data));

        return {
            id: oid,
            order: data,
            res: await promise.all(requests)
        }
    } catch (error) {
        return { error}
    }
}

export const getNextOrders = async (user, count, position) => {
    if (!count || !user) return null;
    try {        
        let dataQuery;
        if (!position) {
            dataQuery = query(ref(db, paths.userOrders.replace("%user%", user)), orderByKey(), limitToLast(count));
        } else {
            dataQuery = query(ref(db, paths.userOrders.replace("%user%", user)), orderByKey(), endAt(position), limitToLast(count));
        } 
        return await get(dataQuery);
    } catch (error) {
        return { error }
    }
}

export const getOrderProducts = async(ids = []) => {

    if (Array.isArray(ids) && ids.length == 0) return null;
    
    try {
        const data = {};
    
        for (let id of ids) {
            const product = await getProductById(id);
            if (product.exists()) {
                Object.assign(data, product.val());
            }
        }
    
        return Object.keys(data).length > 0 ? data : null;
    } catch (error) {
        return { error }
    }
}