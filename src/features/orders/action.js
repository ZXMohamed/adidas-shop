import { child, increment, push, ref, serverTimestamp, set, update } from "firebase/database";
import { db } from "../../services/firebase";
import paths from "../../data/dbPaths"; 
import { promise } from "zod";

export const sendOrder = async (user, order, orderInfo) => {
try {
    

    if (!user || !order || !orderInfo) return null;

    const oid = push(child(ref(db), paths.orders )).key;console.log(user);

    const data = {
        order,
        orderInfo,
        date: serverTimestamp(),
        user: user
    }

    const requests = [];
    requests.push(set(ref(db, paths.orders + "/" + oid), data));
    requests.push(set(ref(db, paths.userOrders.replace("%user%", user) + "/" + oid), data));

    const res = await Promise.all(requests);

    //*stock

    const updates = {};

    for (let id of Object.keys(order)) {console.log(id);
        updates[`/${id}/stock`] = increment(-order[id].selectedAmount);
    }


    await update(ref(db, paths.products), updates);console.log(updates);

    return {
        id: oid,
        order: data,
        res: res
    };
    } catch (error) {
        console.log(error);    
    }
}