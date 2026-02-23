import { get, ref } from "firebase/database";
import { db } from "../../services/firebase";
import paths from "../../data/dbPaths";

export const getPartners = async () => {
    try {
        return await get(ref(db, paths.partners));
    } catch (error) {
        return { error }
    }
}
    