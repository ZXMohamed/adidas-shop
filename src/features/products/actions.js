import { db } from "../../services/firebase";
import { endAt, get, increment, orderByChild, ref, remove, startAt, update, query, orderByKey, limitToLast, equalTo } from "firebase/database";
import paths from "../../data/dbPaths.json";


//$read (limit / page-count / loadMore / id) //getPage 
export const getProductById = async (id) => {
    if (!id) return null;
    try {
        const dataQuery = query(ref(db, paths.products), orderByKey(), equalTo(id));
        return await get(dataQuery);
    } catch (error) {
        return { error }
    }
}

export const getProductsByLimit = async (limit) => {
    if (!limit && isNaN) return null;
    const dataQuery = query(ref(db, paths.products), orderByKey(), limitToLast(limit));
    return await get(dataQuery);
}

//*search
export const searchProduct = async (searchString, filter) => {
    if (searchString.trim() != "") {
        const capitalizeSearchString = searchString.replace(searchString.charAt(0), searchString.charAt(0).toUpperCase());
        const searchQuery = query(ref(db, paths.products), orderByChild(filter), startAt(capitalizeSearchString.toString()), endAt(capitalizeSearchString.toString() + "\uf8ff"))
        return await get(searchQuery);
    } else {
        return null;
    }
}


//*love
export const isProductLoved = async (id, user) => {
    if (!id || !user) return null;
    try {
        return await get(ref(db, paths.love + "/" + id + "/" + user));
    } catch (error) {
        return {error}
    }
}
export const loveProduct = async (id, user) => {
    if (!id || !user) return null;
    try {        
        const requests = {
            [paths.love + "/" + id + "/" + user]: true,
            [paths.userLove.replace("%user%", user) + "/" + id]: true,
            [paths.products + "/" + id + "/loved"]: increment(+1)
        };
        return await update(ref(db), requests);
    } catch (error) {
        return {error}
    }
}
export const removeProductLove = async (id, user) => {
    if (!id || !user) return null;
    try {        
        const requests = [];
        requests.push(remove(ref(db, paths.love + "/" + id + "/" + user)));
        requests.push(remove(ref(db, paths.userLove.replace("%user%", user) + "/" + id)));
        requests.push(update(ref(db, paths.products + "/" + id), { loved: increment(-1) }));
        return await Promise.all(requests);
    } catch (error) {
        return {error}
    }
}

//*rate
export const isProductRated = async (id, user) => {
    if (!id || !user) return null;
    try {
        return await get(ref(db, paths.rate + "/" + id + "/" + user));
    } catch (error) {
        return {error}
    }
}
export const setProductRate = async (id, user, rate) => {
    if (!id || !user || !rate || rate > 5 || rate < 1) return null;
    try {        
        const requests = {
            [paths.rate + "/" + id + "/" + user]: rate,
            [paths.products + "/" + id + "/n-rate"]: increment(+1),
            [paths.products + "/" + id + "/sum-rate"]: increment(+rate)
        };
        return await update(ref(db), requests);
    } catch (error) {
        return {error}
    }
}
export const updateProductRate = async (id, user, rate, last) => {
    if (!id || !user || !rate || rate > 5 || rate < 1 || !last || last > 5 || last < 1) return null;
    try {        
        const requests = {
            [paths.rate + "/" + id + "/" + user]: rate,
            [paths.products + "/" + id + "/sum-rate"]: increment(+rate - last)
        };
        return await update(ref(db), requests);
    } catch (error) {
        return {error}
    }
}
export const removeProductRate = async (id, user, last) => {
    if (!id || !user || !last) return null;
    try {        
        const requests = [];
        requests.push(remove(ref(db, paths.rate + "/" + id + "/" + user)));
        const updateRequests = {
            [paths.products + "/" + id + "/n-rate"]: increment(-1),
            [paths.products + "/" + id + "/sum-rate"]: increment(-last)
        };
        requests.push(update(ref(db), updateRequests));
        return await Promise.all(requests);
    } catch (error) {
        return {error}
    }
}