import { db } from "../../services/firebase";
import { endAt, get, increment, orderByChild, ref, remove, startAt, update, query, orderByKey, limitToLast, equalTo } from "firebase/database";
import paths from "../../data/dbPaths.json";


//*getPage 
export const getProductById = async (id) => {
    if (!id) return null;
    const dataQuery = query(ref(db, paths.products), orderByKey(), equalTo(id));
    return await get(dataQuery);
}

export const getProductsByLimit = async (limit) => {
    if (!limit && isNaN) return null;
    const dataQuery = query(ref(db, paths.products), orderByKey(), limitToLast(limit));
    return await get(dataQuery);
}

export const getNextProducts = async (count, position) => {
    if (!count) return null;
    let dataQuery;
    if (!position) {
        dataQuery = query(ref(db, paths.products), orderByKey(), limitToLast(count));
    } else {
        dataQuery = query(ref(db, paths.products), orderByKey(), endAt(position), limitToLast(count));
    }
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
export const getNextLovedProducts = async (user, count, position) => {
    if (!count) return null;
    let dataQuery;
    if (!position) {
        dataQuery = query(ref(db, paths.userLove.replace("%user%", user)), orderByKey(), limitToLast(count));
    } else {
        dataQuery = query(ref(db, paths.userLove.replace("%user%", user)), orderByKey(), endAt(position), limitToLast(count));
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
export const isProductLoved = async (id, user) => {
    if (!id || !user) return null;
    return await get(ref(db, paths.love + "/" + id + "/" + user));
}
export const loveProduct = async (id, user) => {
    if (!id || !user) return null;
    const requests = [];
    let requestBody = {}
    requestBody[user] = true
    requests.push(update(ref(db, paths.love + "/" + id), requestBody));
    requestBody[id] = true
    requests.push(update(ref(db, paths.userLove.replace("%user%",user)), requestBody));
    requests.push(update(ref(db, paths.products + "/" + id), { loved: increment(+1) }));
    return await Promise.all(requests)
}
export const removeProductLove = async (id, user) => {
    if (!id || !user) return null;
    const requests = [];
    requests.push(remove(ref(db, paths.love + "/" + id + "/" + user)));
    requests.push(remove(ref(db, paths.userLove.replace("%user%", user) + "/" + id)));
    requests.push(update(ref(db, paths.products + "/" + id), { loved: increment(-1) }));
    return await Promise.all(requests);
}
export const getProductLoveCount = async (id) => {
    if (!id) return null;
    return await get(ref(db, paths.productLove.replace("%id%", id)));
}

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
    return await get(ref(db, paths.userCart.replace("%user%", user) + "/" + id));
}
export const addToCart = async (id, user,) => {
    if (!id || !user) return null;
    const requests = [];
    let requestBody = {}
    requestBody[id] = true
    requests.push(update(ref(db, paths.userCart.replace("%user%", user)), requestBody));
    return await Promise.all(requests);
}
export const removeFromCart = async (id, user) => {
    if (!id || !user) return null;
    const requests = [];
    requests.push(remove(ref(db, paths.userCart.replace("%user%", user) + "/" + id)));
    return await Promise.all(requests);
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