import { child, endAt, get, limitToLast, orderByKey, push, query, ref, serverTimestamp, set } from "firebase/database";
import { db } from "../../services/firebase";
import paths from "../../data/dbPaths"; 
import { promise } from "zod";
import { getProductById } from "../products/actions";

export const sendOrder = async (user, order, orderInfo) => {

    if (!user || !order || !orderInfo) return null;

    const oid = push(child(ref(db), paths.orders )).key;console.log(user);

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
    };
}

export const getNextOrders = async (user, count, position) => {
    if (!count,!user) return null;
    let dataQuery;
    if (!position) {
        dataQuery = query(ref(db, paths.userOrders.replace("%user%", user)), orderByKey(), limitToLast(count));
    } else {
        dataQuery = query(ref(db, paths.userOrders.replace("%user%", user)), orderByKey(), endAt(position), limitToLast(count));
    } console.log(get(dataQuery));
    return await get(dataQuery);
}

export const getOrderProducts = async (ids) => {

    const data = {};

    for (let id of ids) {
        const product = await getProductById(id);
        if (product.exists()) {
            Object.assign(data, product.val());
        }
    }

    return Object.keys(data).length > 0 ? data : null;
}