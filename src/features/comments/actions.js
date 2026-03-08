import { db } from "../../services/firebase";
import { child, endAt, get, increment, limitToLast, orderByKey, push, query, ref, remove, serverTimestamp, set, update } from "firebase/database"
import paths from "../../data/dbPaths"; 


export const getNextComments = async (id, count, position) => {console.log(id,count,position);
    if (!id || !count) return null;
    try {       
        let dataQuery;
        if (!position) {
            dataQuery = query(ref(db, paths.comments + "/" + id), orderByKey(), limitToLast(count));
        } else {
            dataQuery = query(ref(db, paths.comments + "/" + id), orderByKey(), endAt(position), limitToLast(count));
        }
        return await get(dataQuery);
    } catch (error) {
        return { error }
    }
}

export const sendComment = async (user, product, text) => {
    if (!user || !product || !text) return null;
    try {        
        const cid = push(child(ref(db), paths.comments + "/" + product)).key;
    
        const data = {
            uid: user,
            pid: product,
            loved: 0,
            text: text,
            date: serverTimestamp()
        }
        return {
            id: cid,
            comment: data,
            res: await set(ref(db, paths.comments + "/" + product + "/" + cid), data)
        };
    } catch (error) {
        return {error}
    }
}

export const isCommentLoved = async (id, user, product) => {
    if (!id || !user || !product) return null;
    try {
        return await get(ref(db, paths.commentLove + "/" + product + "/" + id + "/" + user));
    } catch (error) {
        return {error}
    }
}
export const loveComment = async (id, user, product) => {
    if (!id || !product || !user) return null;
    try {
        const requests = {
            [paths.commentLove + "/" + product + "/" + id + "/" + user]: true,
            [paths.comments + "/" + product + "/" + id + "/loved"]: increment(+1)
        };
        return await update(ref(db), requests);
    } catch (error) {
        return {error}
    }
}
export const removeCommentLove = async (id, user, product) => {
    if (!id || !product || !user) return null;
    try {        
        const requests = [];
        requests.push(remove(ref(db, paths.commentLove + "/" + product + "/" + id + "/" + user)));
        requests.push(update(ref(db, paths.comments + "/" + product + "/" + id), { loved: increment(-1) }));
        return await Promise.all(requests);
    } catch (error) {
        return {error}
    }
}

export const removeComment = async (id, user, product) => {
    if (!id || !product) return null;
    try {
        const requests = [];
        requests.push(remove(ref(db, paths.comments + "/" + product + "/" + id)));
        requests.push(remove(ref(db, paths.commentLove + "/" + product + "/" + id + "/" + user)));
        return await Promise.all(requests);        
    } catch (error) {
        return {error}
    }
}
