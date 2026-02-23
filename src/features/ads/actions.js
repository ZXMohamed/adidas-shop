import paths from "../../data/dbPaths.json";
import { get, ref } from "firebase/database";
import { db } from "../../services/firebase";


export const getAds = async () => {
    try {
        return await get(ref(db, paths.ads));
    } catch (error) {
        return { error }
    }
}
    