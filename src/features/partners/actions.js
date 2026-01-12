import { get, ref } from "firebase/database";
import { db } from "../../services/firebase";
import paths from "../../data/dbPaths";

export const getData = async() => await get(ref(db, paths.partners));