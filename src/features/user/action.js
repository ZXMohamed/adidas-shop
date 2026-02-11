import paths from "../../data/dbPaths.json"; 
import { db } from "../../services/firebase";
import { get, ref } from "firebase/database";

export const getPublicDataById = async (id) => {
    if (!id) return null;
    return await get(ref(db, paths.users + "/" + id + "/" + "public"));
}