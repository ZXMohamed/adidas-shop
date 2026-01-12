import { endAt, get, increment, orderByChild, ref, remove, startAt, update, query, orderByKey, limitToLast } from "firebase/database"
import { db } from "../../services/firebase";
import paths from "../../data/dbPaths.json";





export function rate(id, user, rate, success) { 
    const requests = [];
    let rbody = {}
    rbody[user] = rate
    requests.push(update(ref(db, "rate/" + id), rbody));
    requests.push(update(ref(db, "Products/" + id + ""), { "n-rate": increment(+1) }));
    requests.push(update(ref(db, "Products/" + id + ""), { "sum-rate": increment(+rate) }));
    Promise.all(requests).then(() => {
        success();
    })
}
export function updaterate(id, user, last, rate, success) {
    const requests = [];
    let rbody = {}
    rbody[user] = rate
    requests.push(update(ref(db, "rate/" + id), rbody));
    requests.push(update(ref(db, "Products/" + id + ""), { "sum-rate": increment(-last) }));
    requests.push(update(ref(db, "Products/" + id + ""), { "sum-rate": increment(+rate) }));
    Promise.all(requests).then(() => {
        success();
    })
}
export function removerate(id, user, last, success) { 
    const requests = [];
    requests.push(remove(ref(db, "rate/" + id + "/" + user)));
    requests.push(update(ref(db, "Products/" + id + ""), { "n-rate": increment(-1) }));
    requests.push(update(ref(db, "Products/" + id + ""), { "sum-rate": increment(-last) }));
    Promise.all(requests).then(() => {
        success();
    })
}


//$read (limit / page-count / loadMore / id)
export const getDataByLimit = async (limit) => {
    if (!limit && isNaN) return null;
    const dataQuery = query(ref(db, paths.products), orderByKey(), limitToLast(limit));
    return await get(dataQuery);
}

//*search
export const search = async (searchString, filter) => {
    if (searchString.trim() != "") {
        const capitalizeSearchString = searchString.replace(searchString.charAt(0), searchString.charAt(0).toUpperCase());
        const searchQuery = query(ref(db, paths.products), orderByChild(filter), startAt(capitalizeSearchString.toString()), endAt(capitalizeSearchString.toString() + "\uf8ff"))
        return await get(searchQuery);
    } else {
        return null;
    }
}


//*love
export const isLoved = async (id, user) => {
    if (!id || !user) return null;
    return await get(ref(db, paths.love + "/" + id + "/" + user));
}
export const love = async (id, user) => {
    if (!id || !user) return null;
    const requests = [];
    let requestBody = {}
    requestBody[user] = true
    requests.push(update(ref(db, paths.love + "/" + id), requestBody));
    requestBody[id] = true
    requests.push(update(ref(db, paths.userLove.replace("%user%",user)), requestBody));
    requests.push(update(ref(db, paths.productLove.replace("%id%",id)), { loved: increment(+1) }));
    return await Promise.all(requests)
}
export const removeLove = async (id, user) => {
    if (!id || !user) return null;
    const requests = [];
    requests.push(remove(ref(db, paths.love + "/" + id + "/" + user)));
    requests.push(remove(ref(db, paths.userLove.replace("%user%", user) + "/" + id)));
    requests.push(update(ref(db, paths.productLove.replace("%id%", id)), { loved: increment(-1) }));
    return await Promise.all(requests);
}

//*cart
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
