import { db } from "../../services/firebase";
import { endAt, get, increment, orderByChild, ref, remove, startAt, update, query, orderByKey, limitToLast, equalTo, endBefore } from "firebase/database";
import paths from "../../data/dbPaths.json";


//$read (limit / page-count / loadMore / id)
//*getPage 
export const getProductById = async (id) => {
    if (!id) return null;
    const dataQuery = query(ref(db, paths.products), orderByKey(), equalTo(id));
    return await get(dataQuery);
}

export const getProductsByLimit = async (limit) => {
    if (!limit && isNaN) return null;
    try {
        const dataQuery = query(ref(db, paths.products), orderByKey(), limitToLast(limit));
        return await get(dataQuery);
    } catch (error) {
        return {error}
    }
}

export const getNextProducts = async (count, position) => {
    if (!count) return null;
    try {
        let dataQuery;
        if (!position) {
            dataQuery = query(ref(db, paths.products), orderByKey(), limitToLast(count));
        } else {
            dataQuery = query(ref(db, paths.products), orderByKey(), endBefore(position), limitToLast(count));
        }
        return await get(dataQuery);
    } catch (error) {
        return { error }
    }
}

//*search
export const search = async (searchString, filter) => {
    if (searchString.trim() == "" || !filter) return null;
    try {
        const capitalizeSearchString = searchString.replace(searchString.charAt(0), searchString.charAt(0).toUpperCase());
        const searchQuery = query(ref(db, paths.products), orderByChild(filter), startAt(capitalizeSearchString.toString()), endAt(capitalizeSearchString.toString() + "\uf8ff"))
        return await get(searchQuery);
    } catch (error) {
        return {error}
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
        const requests = [];
        let requestBody = {};
        requestBody[user] = true;
        requests.push(update(ref(db, paths.love + "/" + id), requestBody));
        requestBody[id] = true;
        requests.push(update(ref(db, paths.userLove.replace("%user%",user)), requestBody));
        requests.push(update(ref(db, paths.productLove.replace("%id%",id)), { loved: increment(+1) }));
        return await Promise.all(requests);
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
        requests.push(update(ref(db, paths.productLove.replace("%id%", id)), { loved: increment(-1) }));
        return await Promise.all(requests);
    } catch (error) {
        return {error}
    }
}
export const getProductLoveCount = async (id) => {
    if (!id) return null;
    return await get(ref(db, paths.productLove.replace("%id%", id)));
}

//*cart
export const isInCart = async (id, user) => {
    if (!id || !user) return null;
    try {
        return await get(ref(db, paths.userCart.replace("%user%", user) + "/" + id));
    } catch (error) {
        return {error}
    }
}
export const addToCart = async (id, user,) => {
    if (!id || !user) return null;
    try {
        const requests = [];
        let requestBody = {}
        requestBody[id] = true
        requests.push(update(ref(db, paths.userCart.replace("%user%", user)), requestBody));
        return await Promise.all(requests);
    } catch (error) {
        return { error }
    }
}
export const removeFromCart = async (id, user) => {
    if (!id || !user) return null;
    try {
        const requests = [];
        requests.push(remove(ref(db, paths.userCart.replace("%user%", user) + "/" + id)));
        return await Promise.all(requests);
    } catch (error) {
        return { error }
    }
}

//*rate
export const isProductRated = async (id, user) => {
    if (!id || !user) return null;
    return await get(ref(db, paths.rate + "/" + id + "/" + user));
}
export const setProductRate = async (id, user, rate) => {
    if (!id || !user || !rate || rate > 5 || rate < 1) return null;
    const requests = [];
    let requestBody = {}
    requestBody[user] = rate
    requests.push(update(ref(db, paths.rate + "/" + id), requestBody));
    requests.push(update(ref(db, paths.products + "/" + id), { "n-rate": increment(+1) }));
    requests.push(update(ref(db, paths.products + "/" + id), { "sum-rate": increment(+rate) }));
    return await Promise.all(requests);
}
export const updateProductRate = async (id, user, rate, last) => {
    if (!id || !user || !rate || rate > 5 || rate < 1 || !last || last > 5 || last < 1) return null;
    const requests = [];
    let requestBody = {}
    requestBody[user] = rate
    requests.push(update(ref(db, paths.rate + "/" + id), requestBody));
    requests.push(update(ref(db, paths.products + "/" + id), { "sum-rate": increment(-last) }));
    requests.push(update(ref(db, paths.products + "/" + id), { "sum-rate": increment(+rate) }));
    return await Promise.all(requests);
}
export const removeProductRate = async (id, user, last) => {
    if (!id || !user || !last) return null;
    const requests = [];
    requests.push(remove(ref(db, paths.rate + "/" + id + "/" + user)));
    requests.push(update(ref(db, paths.products + "/" + id), { "n-rate": increment(-1) }));
    requests.push(update(ref(db, paths.products + "/" + id), { "sum-rate": increment(-last) }));
    return await Promise.all(requests);
}
export const getProductRate = async (id) => {
    if (!id) return null;
    return {
        ["n-rate"]:await get(ref(db, paths.productNRate.replace("%id%", id))),
        ["sum-rate"]: await get(ref(db, paths.productSumRate.replace("%id%", id)))
    };
}