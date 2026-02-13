import { child, push, ref, serverTimestamp, set } from "firebase/database";
import { db } from "../../services/firebase";
import paths from "../../data/dbPaths"; 
import { promise } from "zod";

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