import paths from "../../data/dbPaths.json"; 
import { db } from "../../services/firebase";
import { get, ref } from "firebase/database";

export const getUserPublicDataById = async (user) => {
    if (!user) return null;
    try {
        return await get(ref(db, paths.userPublic.replace("%user%",user)));
    } catch (error) {
        return {error}
    }
}