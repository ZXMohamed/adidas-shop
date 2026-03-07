import { db } from "../../services/firebase";
import { get, ref, remove, update } from "firebase/database";
import paths from "../../data/dbPaths.json";


//*cart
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