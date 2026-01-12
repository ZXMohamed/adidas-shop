import paths from "../../data/dbPaths.json";
import { get, ref } from "firebase/database";
import { db } from "../../services/firebase";


export const getData = async() => await get(ref(db, paths.ads));